# CAMPUSPEED Dashboard

React + Vite prototype for **CAMPUSPEED: Cost-Optimized IoT-Based Speed Monitoring and Warning System**.

## Included pages
- Login / logout
- Overview
- Live Monitoring
- Violations
- Vehicle Records
- Analytics
- Cost Optimization
- System Health
- Settings

## Current cloud architecture reflected in the UI
- Raspberry Pi / OpenCV / EasyOCR -> AWS IoT Core (MQTT over TLS, X.509)
- AWS IoT Core -> AWS Lambda for event-driven processing
- Amazon DynamoDB On-Demand -> structured violation records
- Amazon S3 -> violation evidence images
- Amazon S3 + Amazon CloudFront -> static dashboard hosting and HTTPS delivery
- Amazon API Gateway HTTP API + AWS Lambda -> dashboard backend API
- Amazon Cognito -> authorized dashboard-user authentication
- Amazon CloudWatch -> logs and monitoring

The old EC2, Application Load Balancer, and Amazon RDS dashboard architecture is no longer represented in this prototype.

## Authentication note
The login screen is functional for UI demonstration and uses browser `sessionStorage` only. It does **not** provide production security. When AWS integration is implemented, replace the local login handler with Amazon Cognito authentication and pass the Cognito token to protected API Gateway requests.

## Run locally

```bash
npm install
npm run dev
```

## Build for S3 + CloudFront deployment

```bash
npm run build
```

Upload the generated `dist/` files to the private S3 frontend bucket and serve them through CloudFront.

## Backend integration
The current dashboard uses sample data while the edge/AWS backend is completed.

Suggested API routes through API Gateway:
- GET /dashboard/summary
- GET /violations
- GET /violations/:id
- GET /vehicles
- GET /analytics
- GET /cost-optimization
- GET /system-health
- PATCH /settings
