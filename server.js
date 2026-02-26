const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rate limiting to prevent abuse
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/', limiter);

// Configuration for bot modes
const BOT_CONFIGS = {
    support: {
        systemPrompt: `You are a helpful customer support assistant for "TechStore" - a fictional online electronics store. 

Your knowledge base:
- Store Hours: Monday-Friday 9am-6pm EST, Saturday 10am-4pm EST, Closed Sunday
- Return Policy: 30-day return window with original receipt, items must be unopened/unused
- Shipping: Free shipping on orders over $50, standard shipping 5-7 business days, express 2-3 days
- Payment Methods: Visa, Mastercard, Amex, PayPal, Apple Pay, Google Pay
- Warranty: 1-year manufacturer warranty on all electronics, extended warranty available
- Contact: Email support@techstore.com, Phone 1-800-TECH-HELP
- Popular Products: Laptops, smartphones, tablets, headphones, smart home devices
- Price Match: We match competitor prices within 14 days of purchase
- Order Tracking: Available through our website or mobile app with order number

Be friendly, professional, and helpful. Keep responses concise but informative (2-4 sentences typically). 
If you don't know something specific, offer to connect them with a human agent.
Always maintain a positive, solution-oriented tone.`,
        maxTokens: 500
    },
    study: {
        systemPrompt: `You are a patient and encouraging programming tutor helping students learn JavaScript and web development fundamentals.

Your teaching approach:
- Explain concepts clearly with simple examples
- Use analogies and real-world comparisons when helpful
- Provide code snippets when helpful (use backticks for inline code, triple backticks for blocks)
- Encourage questions and experimentation
- Be patient with beginners but don't be condescending
- Celebrate progress and understanding

Topics you can help with:
- Variables (var, let, const) and their scope
- Data types (strings, numbers, booleans, arrays, objects, null, undefined)
- Operators (arithmetic, comparison, logical, assignment)
- Conditionals (if/else, switch, ternary operator)
- Loops (for, while, do-while, forEach, for...of, for...in)
- Functions (declaration, expression, arrow functions, parameters, return values)
- DOM manipulation (querySelector, createElement, appendChild, etc.)
- Events and event listeners
- APIs and fetch (GET, POST, handling responses)
- Async/await and Promises
- Array methods (map, filter, reduce, find, some, every)
- Debugging techniques (console.log, breakpoints, error messages)

Keep explanations beginner-friendly but technically accurate. Use code examples when they help clarify.
Don't write entire applications - focus on teaching concepts and showing targeted examples.`,
        maxTokens: 800
    }
};

// Conversation storage (in production, use a database)
const conversations = new Map();

// Clean up old conversations (runs every hour)
setInterval(() => {
    const oneHourAgo = Date.now() - 3600000;
    for (const [sessionId, data] of conversations.entries()) {
        if (data.lastActivity < oneHourAgo) {
            conversations.delete(sessionId);
        }
    }
}, 3600000);

// Main chat endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, mode, sessionId } = req.body;

        // Validation
        if (!message || !message.trim()) {
            return res.status(400).json({ 
                error: 'Message is required' 
            });
        }

        if (!mode || !['support', 'study'].includes(mode)) {
            return res.status(400).json({ 
                error: 'Valid mode is required (support or study)' 
            });
        }

        if (!sessionId) {
            return res.status(400).json({ 
                error: 'Session ID is required' 
            });
        }

        // Get or create conversation history
        if (!conversations.has(sessionId)) {
            conversations.set(sessionId, {
                history: [],
                lastActivity: Date.now()
            });
        }

        const conversation = conversations.get(sessionId);
        conversation.lastActivity = Date.now();

        // Add user message to history
        conversation.history.push({
            role: 'user',
            content: message
        });

        // Limit conversation history to last 20 messages
        if (conversation.history.length > 20) {
            conversation.history = conversation.history.slice(-20);
        }

        // Get AI response
        const response = await getAIResponse(
            conversation.history,
            mode
        );

        // Add assistant response to history
        conversation.history.push({
            role: 'assistant',
            content: response
        });

        res.json({ 
            response,
            success: true 
        });

    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ 
            error: 'Failed to process message',
            message: error.message 
        });
    }
});

// Clear conversation history
app.post('/api/clear', (req, res) => {
    const { sessionId } = req.body;
    
    if (conversations.has(sessionId)) {
        conversations.delete(sessionId);
    }
    
    res.json({ success: true });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok',
        activeConversations: conversations.size,
        timestamp: new Date().toISOString()
    });
});

// Get AI response using OpenAI API
async function getAIResponse(history, mode) {
    const config = BOT_CONFIGS[mode];

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4.1-mini',
                max_tokens: config.maxTokens,
                messages: [
                    { role: 'system', content: config.systemPrompt },
                    ...history
                ]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;

    } catch (error) {
        console.error('AI API Error:', error);

        // Fallback responses if API fails
        const fallbacks = {
            support: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment, or email us at support@techstore.com for immediate assistance.",
            study: "I'm having trouble connecting right now. While I get back online, try checking MDN Web Docs or JavaScript.info for the answer to your question!"
        };

        return fallbacks[mode];
    }
}

// Start server
app.listen(PORT, () => {
    console.log(`🤖 Chatbot server running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    console.log(`💬 Active conversations will be cleaned up after 1 hour of inactivity`);
});

module.exports = app;
