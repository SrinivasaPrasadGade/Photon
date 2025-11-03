# PHOTON Deployment Guide

## 🌐 Production Deployment

This guide covers deploying PHOTON to production environments.

## Prerequisites

- Python 3.8+ installed
- Node.js 16+ installed
- MongoDB instance (local or Atlas)
- Domain and SSL certificate (optional)

## Deployment Options

### Option 1: Cloud Platforms

#### Heroku

**Backend:**
```bash
# Install Heroku CLI
heroku create photon-backend

# Add buildpacks
heroku buildpacks:add heroku/python
heroku buildpacks:add heroku/nodejs

# Set environment variables
heroku config:set MONGODB_URL=your_mongodb_atlas_url
heroku config:set SECRET_KEY=your_secret_key

# Deploy
cd backend
git push heroku main
```

**Frontend:**
```bash
# Create frontend app
heroku create photon-frontend

# Deploy
cd frontend
heroku buildpacks:add heroku/nodejs
git push heroku main
```

#### AWS

**Backend (EC2):**
```bash
# Launch EC2 instance
# Install dependencies
sudo apt update
sudo apt install python3-pip mongodb
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Use systemd service
sudo nano /etc/systemd/system/photon-api.service

# Add service configuration
[Unit]
Description=PHOTON API
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/Photon/backend
Environment="PATH=/home/ubuntu/Photon/backend/venv/bin"
ExecStart=/home/ubuntu/Photon/backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000

[Install]
WantedBy=multi-user.target

# Start service
sudo systemctl enable photon-api
sudo systemctl start photon-api
```

**Frontend (S3 + CloudFront):**
```bash
# Build for production
cd frontend
npm run build

# Upload to S3
aws s3 sync build/ s3://photon-frontend

# Configure CloudFront
# Point to your S3 bucket
# Enable HTTPS and custom domain
```

#### Google Cloud Platform

**Backend (App Engine):**
```yaml
# app.yaml
runtime: python39

env_variables:
  MONGODB_URL: your_mongodb_url
  SECRET_KEY: your_secret_key

handlers:
- url: /.*
  script: auto
```

**Frontend (Firebase Hosting):**
```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

### Option 2: Docker Deployment

**Dockerfile (Backend):**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Dockerfile (Frontend):**
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - MONGODB_URL=mongodb://mongo:27017/photon
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

  mongo:
    image: mongo:latest
    volumes:
      - mongo-data:/data/db
    ports:
      - "27017:27017"

volumes:
  mongo-data:
```

**Deploy:**
```bash
docker-compose up -d
```

### Option 3: VPS Deployment (DigitalOcean, Linode, etc.)

```bash
# Install dependencies
sudo apt update
sudo apt install nginx python3-pip python3-venv nodejs npm mongodb

# Clone repository
git clone your-repo.git
cd Photon

# Setup backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate

# Setup frontend
cd ../frontend
npm install
npm run build

# Configure nginx
sudo nano /etc/nginx/sites-available/photon

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /path/to/Photon/frontend/build;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/photon /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Create systemd service for backend
sudo nano /etc/systemd/system/photon-api.service
# (Use the same configuration as AWS section)

sudo systemctl enable photon-api
sudo systemctl start photon-api
```

## Environment Configuration

### Production Environment Variables

**Backend (.env):**
```env
MONGODB_URL=mongodb://your-mongodb-url/photon
SECRET_KEY=your-very-secure-secret-key-here
DEBUG=False
ALLOWED_ORIGINS=https://your-domain.com
```

**Frontend (.env):**
```env
REACT_APP_API_URL=https://api.your-domain.com
```

### Security Checklist

- [ ] Set `DEBUG=False` in production
- [ ] Use strong `SECRET_KEY`
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for specific domains
- [ ] Set up rate limiting
- [ ] Use MongoDB authentication
- [ ] Enable firewall rules
- [ ] Set up regular backups
- [ ] Use environment variables for secrets
- [ ] Enable logging and monitoring

## Monitoring & Maintenance

### Backend Monitoring

```python
# Add to requirements.txt
prometheus-client==0.18.0
sentry-sdk==1.38.0

# Add to app/main.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[FastApiIntegration()]
)

from prometheus_client import Counter, Histogram

REQUEST_COUNT = Counter('requests_total', 'Total requests')
REQUEST_LATENCY = Histogram('request_latency_seconds', 'Request latency')
```

### Frontend Monitoring

```javascript
// Add to src/index.js
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

### Health Checks

```bash
# Backend health check
curl http://your-api.com/api/health

# Expected response:
# {"status":"healthy","service":"PHOTON Energy Optimization API"}
```

## Scaling

### Horizontal Scaling

1. **Load Balancer**: Use nginx or AWS ELB
2. **Multiple Backend Instances**: Run multiple uvicorn workers
3. **Database Replication**: MongoDB replica sets
4. **CDN**: CloudFront/Cloudflare for frontend
5. **Caching**: Redis for frequently accessed data

### Performance Optimization

```python
# backend/app/main.py
# Add worker class for better performance
uvicorn.run(
    app,
    host="0.0.0.0",
    port=8000,
    workers=4,  # Number of CPU cores
    log_level="info"
)
```

## Backup Strategy

### MongoDB Backup

```bash
# Manual backup
mongodump --uri="mongodb://your-url/photon" --out=/backup/photon-$(date +%Y%m%d)

# Automated daily backup (crontab)
0 2 * * * mongodump --uri="mongodb://your-url/photon" --out=/backup/photon-$(date +\%Y\%m\%d)

# Restore
mongorestore --uri="mongodb://your-url/photon" /backup/photon-YYYYMMDD/photon
```

### Code Backup

- Use Git with GitHub/GitLab
- Tag releases: `git tag -a v1.0.0 -m "Production release"`
- Maintain release branches

## Troubleshooting

### Common Issues

1. **Backend won't start:**
   - Check Python version
   - Verify virtual environment activated
   - Check port availability
   - Review logs: `journalctl -u photon-api`

2. **Frontend can't connect to API:**
   - Verify API_BASE_URL in .env
   - Check CORS settings
   - Verify backend is running
   - Check firewall rules

3. **MongoDB connection errors:**
   - Verify connection string
   - Check network connectivity
   - Verify authentication credentials
   - Check database permissions

## Post-Deployment

### Verify Deployment

```bash
# Test all endpoints
curl https://api.your-domain.com/api/health
curl https://api.your-domain.com/api/realtime
curl https://api.your-domain.com/api/costs

# Check frontend
open https://your-domain.com
```

### Set Up CI/CD

**GitHub Actions (.github/workflows/deploy.yml):**
```yaml
name: Deploy PHOTON

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to server
        run: |
          ssh user@your-server.com 'cd Photon/backend && git pull && sudo systemctl restart photon-api'
  
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to server
        run: |
          ssh user@your-server.com 'cd Photon/frontend && git pull && npm run build && sudo systemctl restart nginx'
```

## Support

For deployment issues:
- Check application logs
- Review nginx/webserver logs
- Monitor system resources
- Check database connectivity
- Verify environment variables

---

**Happy deploying! 🚀**

