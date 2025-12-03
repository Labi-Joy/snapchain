#!/bin/bash

# SnapChain Deployment Script
# This script helps deploy SnapChain to various platforms

set -e

echo "🚀 SnapChain Deployment Script"
echo "=============================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Check if Reown Project ID is set
if [ -z "$NEXT_PUBLIC_REOWN_PROJECT_ID" ] && [ ! -f ".env.local" ]; then
    echo "⚠️  Warning: No Reown Project ID found!"
    echo "   Please set NEXT_PUBLIC_REOWN_PROJECT_ID environment variable"
    echo "   or create a .env.local file with your Project ID"
    echo ""
    echo "   Get your Project ID from: https://cloud.reown.com"
    echo ""
    read -p "   Continue anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Function to deploy to Vercel
deploy_vercel() {
    echo "📦 Deploying to Vercel..."

    if ! command -v vercel &> /dev/null; then
        echo "📥 Installing Vercel CLI..."
        npm install -g vercel
    fi

    echo "🔧 Running production build test..."
    npm run build

    echo "🚀 Deploying to Vercel..."
    vercel --prod

    echo "✅ Deployment complete!"
    echo "🌐 Your app should be live at the URL shown above"
}

# Function to deploy to Netlify
deploy_netlify() {
    echo "📦 Deploying to Netlify..."

    if ! command -v netlify &> /dev/null; then
        echo "📥 Installing Netlify CLI..."
        npm install -g netlify-cli
    fi

    echo "🔧 Running production build test..."
    npm run build

    echo "🚀 Deploying to Netlify..."
    netlify deploy --prod --dir=.next

    echo "✅ Deployment complete!"
}

# Function to deploy to Railway
deploy_railway() {
    echo "📦 Deploying to Railway..."

    if ! command -v railway &> /dev/null; then
        echo "📥 Installing Railway CLI..."
        npm install -g @railway/cli
    fi

    echo "🔧 Running production build test..."
    npm run build

    echo "🚀 Deploying to Railway..."
    railway up

    echo "✅ Deployment complete!"
}

# Function to create Docker build
build_docker() {
    echo "🐳 Building Docker image..."

    echo "🔧 Creating optimized build..."
    DOCKER_BUILD=true npm run build

    echo "📦 Building Docker image..."
    docker build -t snapchain:latest .

    echo "✅ Docker image built successfully!"
    echo "🚀 Run with: docker run -p 3000:3000 -e NEXT_PUBLIC_REOWN_PROJECT_ID=your-id snapchain:latest"
}

# Main menu
echo "Choose deployment target:"
echo "1) Vercel (Recommended)"
echo "2) Netlify"
echo "3) Railway"
echo "4) Docker Build"
echo "5) Exit"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        deploy_vercel
        ;;
    2)
        deploy_netlify
        ;;
    3)
        deploy_railway
        ;;
    4)
        build_docker
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Don't forget to:"
echo "   1. Set up your custom domain"
echo "   2. Configure environment variables on your platform"
echo "   3. Monitor your app's performance"
echo "   4. Set up analytics (if desired)"