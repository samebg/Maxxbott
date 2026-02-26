const assert = require('assert');

// Test configuration
const API_URL = 'http://localhost:3000/api';
const TEST_SESSION = 'test_' + Date.now();

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m'
};

async function runTests() {
    console.log(`${colors.blue}Starting automated tests...${colors.reset}\n`);
    
    let passed = 0;
    let failed = 0;
    const results = [];

    // Test 1: Health Check
    try {
        const res = await fetch(`${API_URL}/health`);
        const data = await res.json();
        assert(data.status === 'ok', 'Health check failed');
        assert(typeof data.activeConversations === 'number', 'Missing activeConversations');
        console.log(`${colors.green}PASS: Test 1: Health check passed${colors.reset}`);
        results.push({ test: 'Health Check', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 1: Health check failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Health Check', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 2: Customer Support Response
    try {
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What are your store hours?',
                mode: 'support',
                sessionId: TEST_SESSION
            })
        });
        const data = await res.json();
        assert(data.success === true, 'Support mode failed');
        assert(data.response.length > 0, 'Empty response');
        assert(typeof data.response === 'string', 'Response not a string');
        console.log(`${colors.green}PASS: Test 2: Customer support response passed${colors.reset}`);
        results.push({ test: 'Customer Support', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 2: Customer support failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Customer Support', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 3: Study Buddy Response
    try {
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What is a variable?',
                mode: 'study',
                sessionId: TEST_SESSION + '_2'
            })
        });
        const data = await res.json();
        assert(data.success === true, 'Study mode failed');
        assert(data.response.length > 0, 'Empty response');
        console.log(`${colors.green}PASS: Test 3: Study buddy response passed${colors.reset}`);
        results.push({ test: 'Study Buddy', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 3: Study buddy failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Study Buddy', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 4: Invalid Mode Rejection
    try {
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Test',
                mode: 'invalid',
                sessionId: TEST_SESSION
            })
        });
        assert(res.status === 400, 'Should reject invalid mode with 400 status');
        const data = await res.json();
        assert(data.error, 'Should return error message');
        console.log(`${colors.green}PASS: Test 4: Invalid mode rejection passed${colors.reset}`);
        results.push({ test: 'Invalid Mode Rejection', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 4: Invalid mode test failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Invalid Mode Rejection', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 5: Missing Required Fields
    try {
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Test'
                // Missing mode and sessionId
            })
        });
        assert(res.status === 400, 'Should reject missing fields with 400 status');
        console.log(`${colors.green}PASS: Test 5: Missing fields validation passed${colors.reset}`);
        results.push({ test: 'Missing Fields Validation', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 5: Missing fields validation failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Missing Fields Validation', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 6: Empty Message Rejection
    try {
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: '   ',
                mode: 'support',
                sessionId: TEST_SESSION
            })
        });
        assert(res.status === 400, 'Should reject empty message');
        console.log(`${colors.green}PASS: Test 6: Empty message rejection passed${colors.reset}`);
        results.push({ test: 'Empty Message Rejection', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 6: Empty message rejection failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Empty Message Rejection', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 7: Conversation Context
    try {
        const session = TEST_SESSION + '_context';
        
        // First message
        const res1 = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What are your store hours?',
                mode: 'support',
                sessionId: session
            })
        });
        const data1 = await res1.json();
        assert(data1.success === true, 'First message failed');
        
        // Follow-up message
        const res2 = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What about on Saturday?',
                mode: 'support',
                sessionId: session
            })
        });
        const data2 = await res2.json();
        assert(data2.success === true, 'Follow-up message failed');
        
        console.log(`${colors.green}PASS: Test 7: Conversation context passed${colors.reset}`);
        results.push({ test: 'Conversation Context', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 7: Conversation context failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Conversation Context', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 8: Clear Conversation
    try {
        const res = await fetch(`${API_URL}/clear`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId: TEST_SESSION })
        });
        const data = await res.json();
        assert(data.success === true, 'Clear failed');
        console.log(`${colors.green}PASS: Test 8: Clear conversation passed${colors.reset}`);
        results.push({ test: 'Clear Conversation', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 8: Clear conversation failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Clear Conversation', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 9: Different Session Isolation
    try {
        const session1 = TEST_SESSION + '_iso1';
        const session2 = TEST_SESSION + '_iso2';
        
        // Message to session 1
        await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Test message 1',
                mode: 'support',
                sessionId: session1
            })
        });
        
        // Message to session 2
        const res = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Test message 2',
                mode: 'support',
                sessionId: session2
            })
        });
        
        const data = await res.json();
        assert(data.success === true, 'Session isolation failed');
        
        console.log(`${colors.green}PASS: Test 9: Session isolation passed${colors.reset}`);
        results.push({ test: 'Session Isolation', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 9: Session isolation failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Session Isolation', status: 'FAIL', error: error.message });
        failed++;
    }

    // Test 10: Mode Switching
    try {
        const session = TEST_SESSION + '_switch';
        
        // Support mode message
        const res1 = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What are your hours?',
                mode: 'support',
                sessionId: session
            })
        });
        const data1 = await res1.json();
        assert(data1.success === true, 'Support mode failed');
        
        // Study mode message with same session
        const res2 = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'What is a variable?',
                mode: 'study',
                sessionId: session
            })
        });
        const data2 = await res2.json();
        assert(data2.success === true, 'Study mode failed');
        
        console.log(`${colors.green}PASS: Test 10: Mode switching passed${colors.reset}`);
        results.push({ test: 'Mode Switching', status: 'PASS' });
        passed++;
    } catch (error) {
        console.log(`${colors.red}FAIL: Test 10: Mode switching failed - ${error.message}${colors.reset}`);
        results.push({ test: 'Mode Switching', status: 'FAIL', error: error.message });
        failed++;
    }

    // Print results summary
    console.log(`\n${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
    console.log(`${colors.blue}Test Results Summary${colors.reset}`);
    console.log(`${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n`);
    
    const total = passed + failed;
    const successRate = ((passed / total) * 100).toFixed(1);
    
    console.log(`Total Tests: ${total}`);
    console.log(`${colors.green}Passed: ${passed}${colors.reset}`);
    console.log(`${colors.red}Failed: ${failed}${colors.reset}`);
    console.log(`Success Rate: ${successRate}%\n`);
    
    // Print detailed results table
    console.log('Detailed Results:');
    console.log('─'.repeat(60));
    results.forEach((result, index) => {
        const status = result.status === 'PASS' 
            ? `${colors.green}PASS${colors.reset}` 
            : `${colors.red}FAIL${colors.reset}`;
        console.log(`${(index + 1).toString().padStart(2)}. ${result.test.padEnd(30)} ${status}`);
        if (result.error) {
            console.log(`    ${colors.yellow}Error: ${result.error}${colors.reset}`);
        }
    });
    console.log('─'.repeat(60));
    
    // Final message
    if (failed === 0) {
        console.log(`\n${colors.green}All tests passed!${colors.reset}`);
        console.log(`${colors.green}Your chatbot is working perfectly!${colors.reset}\n`);
    } else {
        console.log(`\n${colors.yellow}Some tests failed. Please review the errors above.${colors.reset}\n`);
    }
    
    process.exit(failed > 0 ? 1 : 0);
}

// Check if server is running before running tests
async function checkServer() {
    try {
        const res = await fetch(`${API_URL}/health`);
        if (res.ok) {
            return true;
        }
    } catch (error) {
        console.log(`${colors.red}FAIL: Server not running at ${API_URL}${colors.reset}`);
        console.log(`${colors.yellow}Please start the server first: npm start${colors.reset}\n`);
        process.exit(1);
    }
}

// Main execution
(async () => {
    await checkServer();
    await runTests();
})();
