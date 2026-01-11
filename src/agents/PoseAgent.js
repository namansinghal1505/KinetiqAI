/**
 * AGENT 1: Pose Agent
 * 
 * RESPONSIBILITY: Manages pose detection model and converts camera frames to body keypoints
 * 
 * INPUTS: Camera frame (tensor)
 * OUTPUTS: 17 body keypoints with x, y, confidence scores
 * 
 * HACKATHON EXPLANATION:
 * "This agent loads MoveNet and extracts skeletal data from live video"
 */

import * as poseDetection from '@tensorflow-models/pose-detection';
import * as tf from '@tensorflow/tfjs';

class PoseAgent {
  constructor() {
    this.detector = null;
    this.isReady = false;
    this.modelType = 'MoveNet'; // For demo explanations
  }

  /**
   * Initialize the MoveNet model
   * Uses SinglePose Lightning for speed on mobile devices
   */
  async initialize() {
    try {
      console.log('[PoseAgent] Initializing MoveNet...');
      
      // Wait for TensorFlow.js to be ready
      await tf.ready();
      
      // Load MoveNet SinglePose Lightning model
      // Lightning = faster, less accurate (good for mobile)
      // Thunder = slower, more accurate (too heavy for hackathon demo)
      this.detector = await poseDetection.createDetector(
        poseDetection.SupportedModels.MoveNet,
        {
          modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
          enableSmoothing: true, // Reduces jitter
          minPoseScore: 0.25 // Lower = more lenient detection
        }
      );
      
      this.isReady = true;
      console.log('[PoseAgent] ✅ Ready');
      return true;
      
    } catch (error) {
      console.error('[PoseAgent] Initialization failed:', error);
      this.isReady = false;
      return false;
    }
  }

  /**
   * Detect pose from a single frame
   * 
   * @param {Tensor3D} imageTensor - Camera frame as TF tensor
   * @returns {Array} Array of keypoints or null
   */
  async detectPose(imageTensor) {
    if (!this.isReady || !this.detector) {
      console.warn('[PoseAgent] Not ready yet');
      return null;
    }

    try {
      // Run pose detection
      const poses = await this.detector.estimatePoses(imageTensor);
      
      // MoveNet returns array of poses, we only need first one
      if (poses && poses.length > 0) {
        const pose = poses[0];
        
        // Filter out low-confidence keypoints
        const validKeypoints = pose.keypoints.filter(kp => kp.score > 0.3);
        
        return {
          keypoints: validKeypoints,
          score: pose.score || 0,
          timestamp: Date.now()
        };
      }
      
      return null;
      
    } catch (error) {
      console.error('[PoseAgent] Detection error:', error);
      return null;
    }
  }

  /**
   * Get specific keypoint by name
   * Useful for targeted analysis
   */
  getKeypoint(poseData, keypointName) {
    if (!poseData || !poseData.keypoints) return null;
    
    return poseData.keypoints.find(kp => kp.name === keypointName);
  }

  /**
   * Check if pose detection is working
   */
  isDetecting(poseData) {
    return poseData && poseData.keypoints && poseData.keypoints.length >= 5;
  }

  /**
   * Cleanup resources
   */
  async dispose() {
    if (this.detector) {
      this.detector.dispose();
      this.detector = null;
    }
    this.isReady = false;
    console.log('[PoseAgent] Disposed');
  }
}

// Singleton instance
export default new PoseAgent();