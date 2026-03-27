import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
import pickle
import json

class AIModel:
    def __init__(self):
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None
        self.model = None
        self.generate_data()
        
    def generate_data(self):
        """Generate synthetic classification dataset"""
        X, y = make_classification(n_samples=1000, n_features=20, n_classes=3,
                                   n_informative=15, random_state=42)
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        self.model = MLPClassifier(hidden_layer_sizes=(64, 32), 
                                  max_iter=1, 
                                  warm_start=True,
                                  random_state=42,
                                  learning_rate_init=0.01)
    
    def train_epoch(self):
        """Train for one epoch and return metrics"""
        if self.model is None:
            raise ValueError("Model not initialized")
        
        self.model.partial_fit(self.X_train, self.y_train, 
                               classes=np.unique(self.y_train))
        
        loss = self.model.loss_
        train_acc = self.model.score(self.X_train, self.y_train) * 100
        test_acc = self.model.score(self.X_test, self.y_test) * 100
        
        y_pred = self.model.predict(self.X_test)
        from sklearn.metrics import confusion_matrix
        cm = confusion_matrix(self.y_test, y_pred).tolist()
        
        return {
            'loss': float(loss),
            'train_accuracy': float(train_acc),
            'test_accuracy': float(test_acc),
            'confusion_matrix': cm
        }
    
    def save_model(self, filename='model.pkl'):
        """Save trained model to file"""
        with open(filename, 'wb') as f:
            pickle.dump(self.model, f)
    
    def load_model(self, filename='model.pkl'):
        """Load trained model from file"""
        with open(filename, 'rb') as f:
            self.model = pickle.load(f)

if __name__ == '__main__':
    # Test the model
    model = AIModel()
    for epoch in range(10):
        metrics = model.train_epoch()
        print(f"Epoch {epoch + 1}: Loss={metrics['loss']:.4f}, "
              f"Test Acc={metrics['test_accuracy']:.2f}%")