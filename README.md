🎯 KinetiqAI – AI-Powered Movement & Posture Coach

Your Personal AI Posture Coach in Your Pocket

Show Image
Show Image
Show Image
Show Image

📋 Table of Contents

Overview
Hackathon Tracks
Key Features
Architecture
Tech Stack
Installation
Usage
Demo Flow
Agent System
Custom Tools
Privacy & Data
Team


🎯 Overview
KinetiqAI is a mobile-first AI application that uses your smartphone camera to analyze your movement and posture in real-time, providing instant feedback to help you move better and reduce the risk of poor posture habits.
The Problem

80% of people experience posture-related discomfort
Professional posture analysis is expensive and inaccessible
Most people lack awareness of their posture issues
Existing solutions require expensive equipment or wearables

Our Solution

Free & accessible - just your smartphone camera
Real-time AI feedback - instant posture analysis
Privacy-first - all processing happens on-device
No wearables needed - works with any phone camera
Low literacy friendly - visual-first design with minimal text


🏆 Hackathon Tracks
This project is built for:
✅ SCAILE – AI for the Next Billion

Mobile-first design for resource-constrained environments
Offline-capable core features (pose detection works without internet)
Low literacy UI with emojis and visual feedback
Works on mid-range smartphones (optimized for performance)
Addresses real need (posture awareness in remote areas)

✅ OnDemand Hackathon Track
Agent-Based Automation:

✅ 6 specialized agents (Pose, Analysis, Feedback, UI, Chat, Session)
✅ 3 custom-built tools (not API wrappers - 1,170+ lines of custom logic)
✅ Clear automation workflow (camera → detection → analysis → feedback)

✅ Best UI/UX (Design) Track

Visual-first design - large buttons, emojis, high contrast
Accessible - WCAG AA compliant, touch-optimized
Mobile-native - smooth animations, native feel
Low digital literacy - minimal text, intuitive flow


✨ Key Features
🎥 Real-Time Pose Detection

Live camera feed with skeleton overlay
17-keypoint body tracking using MoveNet
Color-coded visual feedback (green = good, red = needs work)

📊 Intelligent Analysis

Joint angle calculations
Body alignment checks
Symmetry detection
Stability scoring

💬 Contextual Feedback

Simple, actionable advice
Non-medical language
Exercise-specific guidance
Encouraging messages

📈 Progress Tracking

Session history with scores
Trend analysis (improving/stable/declining)
Goal tracking with milestones
Performance grading (A+ to D)

🎨 Beautiful UI

Dark theme with high contrast
Emoji-based navigation
Smooth animations
Touch-optimized interface


🏗️ Architecture
Agent-Based System (6 Agents)
┌─────────────────────────────────────────────────────────┐
│                    CAMERA FEED                          │
└────────────────────┬────────────────────────────────────┘
                     ↓
          ┌──────────────────────┐
          │   1. POSE AGENT      │
          │   (MoveNet)          │
          └──────────┬───────────┘
                     ↓ Keypoints
          ┌──────────────────────┐
          │  2. ANALYSIS AGENT   │
          │  (Angles & Alignment)│
          └──────────┬───────────┘
                     ↓ Metrics
          ┌──────────────────────┐
          │  3. FEEDBACK AGENT   │
          │  (Score & Errors)    │
          └──────────┬───────────┘
                     ↓ Evaluation
         ┌───────────┴───────────┐
         ↓                       ↓
┌────────────────┐      ┌──────────────────┐
│  4. UI AGENT   │      │  5. CHAT AGENT   │
│  (Skeleton)    │      │  (Messages)      │
└────────┬───────┘      └────────┬─────────┘
         ↓                       ↓
         └───────────┬───────────┘
                     ↓ Combined Feedback
          ┌──────────────────────┐
          │  6. SESSION AGENT    │
          │  (History & Stats)   │
          └──────────────────────┘
Custom Tools (3 Tools)

PoseAnalysisTool (340 lines)

Frame preprocessing
Quality assessment
Center of mass calculation
Performance optimization


PostureEvalTool (380 lines)

Multi-agent orchestration
Exercise-specific rules
Performance tracking
Baseline comparison


SessionTool (450 lines)

Real-time metrics (12+ tracked)
Goal tracking system
Milestone detection
Recommendation engine




🛠️ Tech Stack
Frontend

React Native (0.72) - Cross-platform mobile framework
Expo (49.0) - Development and build tools
React Navigation - Screen navigation

AI/ML

TensorFlow.js (4.11) - Machine learning runtime
MoveNet (Lightning) - Pose detection model
Custom algorithms - Posture evaluation logic

Storage

AsyncStorage - Local data persistence
Privacy-first - No cloud storage, no image saving

UI/UX

React Native SVG - Skeleton rendering
Custom design system - Accessible, mobile-optimized


📦 Installation
Prerequisites

Node.js (v16+)
Expo CLI
Expo Go app on your phone (iOS/Android)

Setup
bash# Clone repository
git clone https://github.com/yourteam/kinetiqai.git
cd kinetiqai

# Install dependencies
npm install

# Start Expo development server
npm start

# Scan QR code with Expo Go app
Build for Production
bash# iOS
eas build --platform ios

# Android
eas build --platform android

🎮 Usage
Quick Start

Open app
Tap "Quick Start" on home screen
Allow camera permission
Position yourself in frame
Get real-time feedback!

Exercise Types

General - Overall posture check
Standing - Vertical alignment focus
Squat - Knee angles and hip alignment
Plank - Torso straightness and arm angles
Lunge - Balance and knee positioning


🎬 Demo Flow (3-5 Minutes)
Act 1: Introduction (30 seconds)
"Meet KinetiqAI - your personal AI posture coach that works entirely on your phone."
Show: Home screen with clean UI
Act 2: The Problem (30 seconds)
"80% of people have posture issues but can't afford professional analysis. We solve this with AI."
Show: Tap "Quick Start"
Act 3: Real-Time Magic (2 minutes)
"Watch as our 6 AI agents work together:"

PoseAgent detects body → skeleton appears
AnalysisAgent calculates angles → numbers update
FeedbackAgent scores posture → score badge shows
UIAgent colors skeleton → green/red feedback
ChatAgent explains issues → message appears
SessionAgent tracks progress → metrics update

Show: Live camera with all feedback elements
Act 4: Results (1 minute)
"End session and see detailed analysis with personalized recommendations."
Show:

Session summary screen
Performance grade (A+)
Milestones achieved
Recommendations

Act 5: Progress (30 seconds)
"Track your improvement over time - all stored locally on your device."
Show: History screen with trend visualization

🤖 Agent System
1. PoseAgent

Role: Pose detection
Tech: MoveNet SinglePose Lightning
Output: 17 body keypoints with confidence scores

2. AnalysisAgent

Role: Mathematical analysis
Logic: Joint angles, alignment, symmetry
Output: Numerical metrics

3. FeedbackAgent

Role: Scoring and error detection
Logic: Threshold-based rules
Output: Score (0-100), error list, severity

4. UIAgent

Role: Visual rendering
Logic: SVG overlay generation
Output: Drawing instructions

5. ChatAgent

Role: Contextual explanations
Logic: Rule-based message selection
Output: Simple, actionable text

6. SessionAgent

Role: Data management
Logic: Tracking, storage, analytics
Output: History, trends, insights


🧰 Custom Tools
Why "Custom" and Not "Wrappers"?
Our tools contain 1,170+ lines of custom logic:
PoseAnalysisTool

Custom frame preprocessing algorithm
Quality assessment scoring (completeness + confidence)
Center of mass calculation
Body part visibility detection
Intelligent frame skipping for performance

PostureEvalTool

Exercise-specific evaluation rules
Performance tracking over time
Baseline comparison algorithm
Trend analysis (improving/stable/declining)
Multi-agent orchestration layer

SessionTool

Real-time metrics tracking (12+ metrics)
Goal-based feedback system
Milestone detection engine
Performance grading algorithm (custom formula)
Personalized recommendation generator
Historical trend analysis


🔒 Privacy & Data
What We Store
✅ Posture scores (numbers)
✅ Error counts and types
✅ Session timestamps
✅ Exercise types
What We DON'T Store
❌ Camera images or video
❌ Personal information
❌ Location data
❌ Cloud uploads
Storage Location

Local only (AsyncStorage on device)
User controlled (can delete anytime)
No external servers
Offline capable


📊 Project Stats

Total Code: ~4,000+ lines
Agents: 6 (1,410 lines)
Tools: 3 (1,170 lines)
Screens: 4 (1,350 lines)
Components: 3 (280 lines)
Utilities: 3 (350 lines)
Development Time: 1 hackathon sprint


🎓 Educational Value
This project demonstrates:

Agent-based architecture for AI applications
On-device ML with TensorFlow.js
Mobile-first design for emerging markets
Privacy-by-default engineering
Accessible UI/UX for low digital literacy
Performance optimization for resource constraints


🚀 Future Roadmap
Phase 2

 More exercise types (yoga, stretching)
 Video recording of sessions
 Social sharing (opt-in)
 Multi-language support

Phase 3

 Wearable integration (optional)
 Physical therapy mode (with medical guidance)
 Trainer dashboard (for professionals)
 Community challenges


👥 Team

Your Name - Full Stack Developer & AI Engineer
Team Member 2 - UI/UX Designer
Team Member 3 - Mobile Developer


📄 License
MIT License - see LICENSE file for details

🙏 Acknowledgments

Anthropic - For Claude API and hackathon opportunity
TensorFlow.js Team - For MoveNet model
Expo Team - For amazing mobile development tools
React Native Community - For open-source contributions


📞 Contact

Email: your.email@example.com
GitHub: github.com/yourteam/kinetiqai
Demo Video: youtube.com/your-demo


⚠️ Disclaimer
KinetiqAI is for general wellness and posture awareness only. It is NOT:

Medical advice or diagnosis
A replacement for professional physical therapy
Suitable for injury rehabilitation without doctor approval

Consult a healthcare professional for medical concerns.

Built with ❤️ for the Anthropic Hackathon
Making AI accessible to the next billion users