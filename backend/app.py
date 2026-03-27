from flask import Flask, send_from_directory
from flask_socketio import SocketIO, emit
import numpy as np
import time
import threading
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import confusion_matrix
import json

app = Flask(__name__, static_folder='../frontend/dist')
app.config['SECRET_KEY'] = 'your-secret-key'
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='eventlet')

# Generate synthetic dataset
X, y = make_classification(n_samples=1000, n_features=20, n_classes=3, 
                           n_informative=15, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Initialize neural network
model = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=1, warm_start=True, 
                      random_state=42, learning_rate_init=0.01)

training_history = []
current_epoch = 0
training_active = True

def train_model():
    global current_epoch, model, training_active
    
    for epoch in range(50):
        if not training_active:
            break
            
        try:
            # Partial fit for one epoch
            model.partial_fit(X_train, y_train, classes=np.unique(y))
            
            # Calculate metrics
            train_loss = model.loss_
            train_accuracy = model.score(X_train, y_train) * 100
            test_accuracy = model.score(X_test, y_test) * 100
            
            # Generate confusion matrix
            y_pred = model.predict(X_test)
            cm = confusion_matrix(y_test, y_pred).tolist()
            
            # Prepare data for frontend
            data = {
                'epoch': epoch + 1,
                'loss': float(train_loss),
                'accuracy': float(test_accuracy),
                'predictions': {
                    'matrix': cm,
                    'timestamp': time.time()
                }
            }
            
            # Store in history
            training_history.append(data)
            current_epoch = epoch + 1
            
            # Emit to all connected clients
            print(f"Epoch {epoch + 1}/50 - Loss: {train_loss:.4f} - Accuracy: {test_accuracy:.2f}%")
            socketio.emit('training_update', data)
            
            # Simulate training time
            time.sleep(0.5)
            
        except Exception as e:
            print(f"Error in training: {e}")
            break
    
    print("Training completed!")
    training_active = False

@app.route('/')
def serve_frontend():
    return send_from_directory(app.static_folder, 'index.html')

@socketio.on('connect')
def handle_connect():
    print('Client connected')
    # Send last 10 epochs of training history if available
    if training_history:
        for data in training_history[-10:]:
            socketio.emit('training_update', data)
            time.sleep(0.1)
    
    # Start training if not already started and training is active
    if current_epoch < 50 and training_active:
        thread = threading.Thread(target=train_model)
        thread.daemon = True
        thread.start()

@socketio.on('disconnect')
def handle_disconnect():
    print('Client disconnected')

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5000, host='0.0.0.0')