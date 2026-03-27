import React, { useEffect, useState } from 'react';
import LossChart from './LossChart';
import AccuracyChart from './AccuracyChart';
import ConfusionMatrix from './ConfusionMatrix';
import NeuralNetworkViz from './NeuralNetworkViz';
import useWebSocket from '../hooks/useWebSocket';

const Dashboard = () => {
  const [trainingData, setTrainingData] = useState({
    loss: [],
    accuracy: [],
    epoch: 0,
    predictions: null
  });
  
  const { data, isConnected } = useWebSocket('http://localhost:5000');

  useEffect(() => {
    if (data) {
      console.log('📊 Updating dashboard with new data:', data);
      setTrainingData(prev => {
        const newLoss = [...prev.loss, data.loss];
        const newAccuracy = [...prev.accuracy, data.accuracy];
        
        console.log('New loss array length:', newLoss.length);
        console.log('New accuracy array length:', newAccuracy.length);
        
        return {
          loss: newLoss,
          accuracy: newAccuracy,
          epoch: data.epoch,
          predictions: data.predictions
        };
      });
    }
  }, [data]);

  // Debug: log when trainingData changes
  useEffect(() => {
    console.log('🔄 TrainingData updated:', {
      epoch: trainingData.epoch,
      lossCount: trainingData.loss.length,
      accCount: trainingData.accuracy.length,
      lastLoss: trainingData.loss[trainingData.loss.length - 1],
      lastAcc: trainingData.accuracy[trainingData.accuracy.length - 1]
    });
  }, [trainingData]);

  return (
    <div className="dashboard">
      <div className="status-card" style={{ 
        background: isConnected ? '#4ade80' : '#f87171', 
        padding: '15px', 
        borderRadius: '10px', 
        marginBottom: '20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h3>{isConnected ? '🟢 Connected to Training Server' : '🔴 Disconnected from Server'}</h3>
        {isConnected && trainingData.epoch > 0 && (
          <p>Receiving data - Epoch {trainingData.epoch}/50</p>
        )}
      </div>

      <div className="chart-container">
        <h2 className="chart-title">🧠 Neural Network Architecture</h2>
        <NeuralNetworkViz epoch={trainingData.epoch} />
      </div>

      <div className="two-columns">
        <div className="chart-container">
          <h2 className="chart-title">📉 Loss Function</h2>
          {trainingData.loss.length > 0 ? (
            <>
              <LossChart data={trainingData.loss} epoch={trainingData.epoch} />
              <div style={{ marginTop: '15px', padding: '10px', background: '#f5f5f5', borderRadius: '5px' }}>
                <p style={{ margin: 0, color: '#666' }}>
                  <strong>Current Loss:</strong> {trainingData.loss[trainingData.loss.length - 1]?.toFixed(4)}
                </p>
                <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '12px' }}>
                  Lower is better - Model is learning!
                </p>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '50px', color: '#999' }}>
              <p>Waiting for training data...</p>
              <p style={{ fontSize: '12px' }}>Make sure backend server is running</p>
            </div>
          )}
        </div>

        <div className="chart-container">
          <h2 className="chart-title">📈 Accuracy</h2>
          {trainingData.accuracy.length > 0 ? (
            <>
              <AccuracyChart data={trainingData.accuracy} epoch={trainingData.epoch} />
              <div style={{ marginTop: '15px', padding: '10px', background: '#f5f5f5', borderRadius: '5px' }}>
                <p style={{ margin: 0, color: '#666' }}>
                  <strong>Current Accuracy:</strong> {trainingData.accuracy[trainingData.accuracy.length - 1]?.toFixed(2)}%
                </p>
                <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '12px' }}>
                  Higher is better - Model improving!
                </p>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '50px', color: '#999' }}>
              <p>Waiting for training data...</p>
            </div>
          )}
        </div>
      </div>

      <div className="chart-container">
        <h2 className="chart-title">🎯 Confusion Matrix</h2>
        <ConfusionMatrix predictions={trainingData.predictions} />
        <p style={{ marginTop: '15px', color: '#666' }}>
          Shows where the model gets confused between different classes.
          <br />
          <strong>Goal:</strong> High numbers on diagonal (correct predictions)
        </p>
      </div>

      <div className="chart-container">
        <h3 style={{ textAlign: 'center', color: '#667eea' }}>
          Training Progress: {trainingData.epoch} / 50 Epochs
        </h3>
        <div style={{ 
          width: '100%', 
          background: '#e0e0e0', 
          borderRadius: '10px',
          marginTop: '10px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            width: `${(trainingData.epoch / 50) * 100}%`, 
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            padding: '10px',
            textAlign: 'center',
            color: 'white',
            transition: 'width 0.5s ease',
            fontWeight: 'bold'
          }}>
            {Math.round((trainingData.epoch / 50) * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;