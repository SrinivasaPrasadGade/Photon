"""
Battery Energy Storage System (BESS) optimization using Q-Learning
"""
import numpy as np
import pandas as pd
from typing import Tuple, List


class BatteryOptimizationModel:
    def __init__(self):
        # Battery parameters
        self.battery_capacity = 20.0  # kWh
        self.max_charge_rate = 5.0  # kW
        self.max_discharge_rate = 5.0  # kW
        self.efficiency = 0.9
        
        # Q-Learning parameters
        self.learning_rate = 0.1
        self.discount_factor = 0.95
        self.epsilon = 0.1
        
        # State discretization
        self.num_battery_states = 10  # Discrete battery levels
        self.num_net_energy_states = 10
        
        # Q-table dimensions: [battery_state, net_energy_state, action]
        # Actions: 0=charge, 1=hold, 2=discharge
        self.q_table = np.zeros((self.num_battery_states, self.num_net_energy_states, 3))
        
        self.is_trained = False
    
    def train(self, historical_data, episodes=1000):
        """
        Train the Q-Learning model on historical data.
        
        Args:
            historical_data: DataFrame with energy data
            episodes: Number of training episodes
        """
        print(f"Training battery optimization model with {episodes} episodes...")
        
        for episode in range(episodes):
            # Sample random day from historical data
            if len(historical_data) < 24:
                historical_data = self._generate_synthetic_data()
            
            day_data = historical_data.tail(24).copy()
            
            # Reset battery state
            battery_state = 0.0
            total_reward = 0
            
            for i in range(len(day_data) - 1):
                # Current state
                net_energy = day_data['net_energy'].iloc[i]
                state = self._discretize_state(battery_state, net_energy)
                
                # Choose action (epsilon-greedy)
                if np.random.random() < self.epsilon:
                    action = np.random.randint(0, 3)
                else:
                    action = np.argmax(self.q_table[state])
                
                # Execute action
                next_battery_state = self._execute_action(battery_state, action, net_energy)
                
                # Calculate reward
                reward = self._calculate_reward(battery_state, next_battery_state, net_energy, i)
                
                # Next state
                next_net_energy = day_data['net_energy'].iloc[i + 1]
                next_state = self._discretize_state(next_battery_state, next_net_energy)
                
                # Q-Learning update
                best_next_action = np.argmax(self.q_table[next_state])
                td_target = reward + self.discount_factor * self.q_table[next_state][best_next_action]
                td_error = td_target - self.q_table[state][action]
                self.q_table[state][action] += self.learning_rate * td_error
                
                # Update for next iteration
                battery_state = next_battery_state
                total_reward += reward
            
            if (episode + 1) % 200 == 0:
                print(f"Episode {episode + 1}/{episodes}, Total reward: {total_reward:.2f}")
        
        self.is_trained = True
        print("Battery optimization model trained successfully!")
    
    def optimize(self, forecast_data, initial_battery_level=None):
        """
        Generate optimal battery schedule for forecasted data.
        
        Args:
            forecast_data: DataFrame with forecasted energy data
            initial_battery_level: Starting battery level (optional)
            
        Returns:
            List of recommended actions
        """
        if initial_battery_level is None:
            initial_battery_level = self.battery_capacity / 2
        
        if not self.is_trained:
            # Simple rule-based optimization if not trained
            return self._rule_based_optimization(forecast_data, initial_battery_level)
        
        actions = []
        battery_state = initial_battery_level
        
        for i in range(len(forecast_data)):
            net_energy = forecast_data['net_energy'].iloc[i]
            state = self._discretize_state(battery_state, net_energy)
            
            # Choose best action
            action_idx = np.argmax(self.q_table[state])
            
            if action_idx == 0:
                action = 'charge'
            elif action_idx == 2:
                action = 'discharge'
            else:
                action = 'hold'
            
            actions.append(action)
            
            # Update battery state for next decision
            battery_state = self._execute_action(battery_state, action_idx, net_energy)
        
        return actions
    
    def _discretize_state(self, battery_level: float, net_energy: float) -> Tuple[int, int]:
        """Convert continuous state to discrete indices."""
        battery_idx = int(np.clip(battery_level / self.battery_capacity * self.num_battery_states, 
                                   0, self.num_battery_states - 1))
        
        # Net energy ranges from about -8 to +8 kWh
        net_energy_idx = int(np.clip((net_energy + 8) / 16 * self.num_net_energy_states, 
                                      0, self.num_net_energy_states - 1))
        
        return battery_idx, net_energy_idx
    
    def _execute_action(self, battery_state: float, action: int, net_energy: float) -> float:
        """Execute action and return new battery state."""
        if action == 0:  # Charge
            # Charge from solar excess
            excess_energy = max(0, net_energy)
            charge_amount = min(excess_energy * self.efficiency, 
                              self.max_charge_rate,
                              self.battery_capacity - battery_state)
            return battery_state + charge_amount
        
        elif action == 2:  # Discharge
            # Discharge to meet demand
            deficit = max(0, -net_energy)
            discharge_amount = min(deficit / self.efficiency,
                                 self.max_discharge_rate,
                                 battery_state)
            return battery_state - discharge_amount
        
        else:  # Hold
            return battery_state
    
    def _calculate_reward(self, current_battery: float, next_battery: float, 
                         net_energy: float, hour: int) -> float:
        """Calculate reward for the RL agent."""
        # Reward based on:
        # 1. Avoiding grid import during peak hours (6 PM - 10 PM)
        # 2. Utilizing battery effectively
        
        if 18 <= hour < 22:  # Peak hours
            if net_energy < 0 and next_battery < current_battery:
                # Good: discharged during peak hours
                return 10.0
            elif net_energy > 0 and next_battery > current_battery:
                # Charging during off-peak in peak hours (less ideal)
                return 2.0
            else:
                return 5.0
        else:  # Off-peak hours
            if net_energy > 0 and next_battery > current_battery:
                # Good: charging during off-peak
                return 8.0
            elif next_battery < current_battery and net_energy < 0:
                # Using battery to avoid grid import
                return 5.0
            else:
                return 3.0
    
    def _rule_based_optimization(self, forecast_data, initial_battery_level):
        """Simple rule-based optimization when RL model is not trained."""
        actions = []
        battery_state = initial_battery_level
        
        for i in range(len(forecast_data)):
            net_energy = forecast_data['net_energy'].iloc[i]
            hour = forecast_data['timestamp'].iloc[i].hour
            
            # Peak hours: discharge if possible
            if 18 <= hour < 22:
                if battery_state > 2:
                    action = 'discharge'
                    battery_state = max(0, battery_state - self.max_discharge_rate)
                else:
                    action = 'hold'
            else:
                # Off-peak: charge if solar available
                if net_energy > 0 and battery_state < self.battery_capacity * 0.9:
                    action = 'charge'
                    battery_state = min(self.battery_capacity, 
                                       battery_state + self.max_charge_rate)
                else:
                    action = 'hold'
            
            actions.append(action)
        
        return actions
    
    def _generate_synthetic_data(self):
        """Generate synthetic data for training."""
        from ..utils.data_processing import generate_synthetic_energy_data
        return generate_synthetic_energy_data(hours=720)


# Singleton instance
optimization_model = BatteryOptimizationModel()

