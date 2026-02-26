# Deployment Guide

This guide covers deploying the AI Chatbot to various platforms.

## 🚀 Quick Deploy Options

### Option 1: Heroku (Recommended for Beginners)

**Prerequisites**:
- Heroku account
- Heroku CLI installed

**Steps**:

1. **Initialize Git repository**:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **Create Heroku app**:
```bash
heroku create your-chatbot-name
```

3. **Set environment variables**:
```bash
heroku config:set OPENAI_API_KEY=your_api_key_here
heroku config:set NODE_ENV=production
```

4. **Deploy**:
```bash
git push heroku main
```

5. **Open your app**:
```bash
heroku open
```

**Cost**: Free tier available (sleeps after 30 min inactivity)

---

### Option 2: Vercel

**Prerequisites**:
- Vercel account
- Vercel CLI installed

**Steps**:

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Create vercel.json**:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    },
    {
      "src": "public/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server.js"
    },
    {
      "src": "/(.*)",
      "dest": "public/$1"
    }
  ],
  "env": {
    "OPENAI_API_KEY": "@anthropic_api_key"
  }
}
```

3. **Deploy**:
```bash
vercel
```

4. **Add environment variable**:
```bash
vercel env add OPENAI_API_KEY
```

**Cost**: Free tier available

---

### Option 3: Railway

**Prerequisites**:
- Railway account

**Steps**:

1. **Go to railway.app**

2. **Click "New Project"**

3. **Select "Deploy from GitHub repo"**

4. **Connect your repository**

5. **Add environment variables** in Railway dashboard:
   - `OPENAI_API_KEY`
   - `NODE_ENV=production`

6. **Railway auto-deploys** on push to main branch

**Cost**: Free tier with $5 credit

---

### Option 4: DigitalOcean App Platform

**Prerequisites**:
- DigitalOcean account

**Steps**:

1. **Create new app** on DigitalOcean App Platform

2. **Connect to GitHub** repository

3. **Configure build settings**:
   - Build Command: `npm install`
   - Run Command: `npm start`

4. **Add environment variables**:
   - `OPENAI_API_KEY`

5. **Deploy**

**Cost**: Starts at $5/month

---

### Option 5: AWS (EC2)

**Prerequisites**:
- AWS account
- SSH key pair

**Steps**:

1. **Launch EC2 instance**:
   - Ubuntu 22.04 LTS
   - t2.micro (free tier)
   - Configure security group (ports 22, 80, 443, 3000)

2. **Connect via SSH**:
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Node.js**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Install PM2** (process manager):
```bash
sudo npm install -g pm2
```

5. **Clone repository**:
```bash
git clone your-repo-url
cd ai-chatbot
npm install
```

6. **Create .env file**:
```bash
nano .env
# Add OPENAI_API_KEY=your_key
```

7. **Start with PM2**:
```bash
pm2 start server.js --name chatbot
pm2 save
pm2 startup
```

8. **Configure Nginx** (optional, for domain):
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/chatbot

# Add:
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

sudo ln -s /etc/nginx/sites-available/chatbot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Cost**: Free tier available for 12 months

---

## 🐳 Docker Deployment

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  chatbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - NODE_ENV=production
    restart: unless-stopped
```

### Build and run

```bash
docker-compose up -d
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- Never commit `.env` file
- Use platform-specific secrets management
- Rotate API keys regularly

### 2. HTTPS
- Use SSL/TLS certificates (Let's Encrypt)
- Force HTTPS in production
- Enable HSTS headers

### 3. Rate Limiting
- Already implemented in code
- Consider CloudFlare for additional DDoS protection
- Monitor usage patterns

### 4. CORS
- Configure allowed origins in production
- Don't use `*` in production

### 5. Updates
- Keep dependencies updated
- Monitor security advisories
- Use `npm audit`

---

## 📊 Monitoring

### Application Monitoring

**PM2 (Node.js)**:
```bash
pm2 monit
pm2 logs chatbot
```

**Heroku**:
```bash
heroku logs --tail
```

**Log Management Services**:
- Loggly
- Papertrail
- Datadog

### Health Checks

The `/api/health` endpoint can be monitored by:
- UptimeRobot
- Pingdom
- StatusCake

---

## 🔧 Environment-Specific Configurations

### Development
```env
NODE_ENV=development
PORT=3000
OPENAI_API_KEY=your_dev_key
```

### Production
```env
NODE_ENV=production
PORT=3000
OPENAI_API_KEY=your_prod_key
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 🚨 Troubleshooting Deployment

### "Module not found" errors
```bash
npm install
# or
npm ci
```

### Port already in use
```bash
# Find process using port 3000
lsof -ti:3000
# Kill it
kill -9 $(lsof -ti:3000)
```

### API key not working
- Verify key is set correctly
- Check for extra spaces
- Ensure quotes aren't included in .env

### Build fails
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Performance Optimization

### 1. Enable Compression

Add to `server.js`:
```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Cache Static Assets

Update headers:
```javascript
app.use(express.static('public', {
  maxAge: '1d'
}));
```

### 3. Use CDN

- CloudFlare
- AWS CloudFront
- Fastly

### 4. Database for Conversations

For high traffic, consider:
- Redis for session storage
- MongoDB for conversation history
- PostgreSQL for analytics

---

## 📈 Scaling

### Horizontal Scaling

**Load Balancer Setup**:
1. Deploy multiple instances
2. Use Nginx/HAProxy as load balancer
3. Share session storage (Redis)

### Vertical Scaling

Upgrade instance size:
- Heroku: Change dyno type
- AWS: Change instance type
- DigitalOcean: Resize droplet

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "your-app-name"
        heroku_email: "your-email@example.com"
```

---

## 📞 Support

If you encounter deployment issues:

1. Check platform-specific documentation
2. Review application logs
3. Verify environment variables
4. Test locally first
5. Check health endpoint: `/api/health`

---

**Last Updated**: February 16, 2024
**Platforms Tested**: Heroku, Vercel, Railway, AWS EC2, DigitalOcean
