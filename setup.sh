#!/bin/bash

# AI Chatbot Setup Script
# This script helps you get started quickly

echo "🤖 AI Chatbot Setup"
echo "===================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found:${NC} $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm found:${NC} $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "🔑 Setting up environment variables..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit .env file and add your ANTHROPIC_API_KEY${NC}"
    echo ""
    read -p "Do you have your Anthropic API key ready? (y/n) " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter your Anthropic API key: " api_key
        if [[ ! -z "$api_key" ]]; then
            # Update .env file with API key
            if [[ "$OSTYPE" == "darwin"* ]]; then
                # macOS
                sed -i '' "s/your_api_key_here/$api_key/" .env
            else
                # Linux
                sed -i "s/your_api_key_here/$api_key/" .env
            fi
            echo -e "${GREEN}✓ API key saved to .env${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  Remember to add your API key to .env before running${NC}"
        echo "Get your API key from: https://console.anthropic.com/"
    fi
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Make sure your ANTHROPIC_API_KEY is set in .env"
echo "2. Start the server: npm start"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "Useful commands:"
echo "  npm start     - Start the server"
echo "  npm run dev   - Start with auto-reload"
echo "  npm test      - Run tests"
echo ""
echo "Documentation:"
echo "  README.md         - Main documentation"
echo "  TESTING.md        - Testing guide"
echo "  DEPLOYMENT.md     - Deployment guide"
echo "  KNOWLEDGE_BASE.md - Bot knowledge base"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
