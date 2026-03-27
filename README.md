# AI Concept Explainer - Interactive Data Visualization Dashboard

A real-time dashboard that visualizes machine learning training metrics, making abstract AI concepts intuitive for non-technical audiences.

## Features

- **Real-time Training Visualization**: Watch a neural network train in real-time with live metrics
- **Interactive Charts**: Loss curves, accuracy plots, and confusion matrices powered by D3.js
- **Scroll-triggered Animations**: GSAP-powered animations that guide users through the learning process
- **Neural Network Visualization**: See the network architecture and activation patterns
- **WebSocket Integration**: Real-time data streaming from Python backend to React frontend

## Tech Stack

- **Frontend**: React, D3.js, GSAP, WebSocket
- **Backend**: Python, Flask, Socket.IO, scikit-learn
- **Build Tool**: Vite
- **Deployment**: AWS S3 + CloudFront

## Installation

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-concept-explainer