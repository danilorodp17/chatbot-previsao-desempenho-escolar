import random
import warnings
warnings.filterwarnings('ignore')

class SchoolPredictionModel:
    def __init__(self):
        self.is_trained = True
        
    def predict_fuzzy(self, g1, g2, absences, failures):
        """Faz previsão usando lógica simples"""
        # Lógica simplificada baseada nas notas e faltas
        score = (g1 + g2) / 40  # Normaliza para 0-1
        score -= absences / 100  # Penaliza faltas
        score -= failures * 0.15  # Penaliza reprovações
        return max(0, min(1, score))
    
    def predict(self, user_data):
        """Faz previsão integrada usando lógica simplificada"""
        
        # Simular previsões dos modelos com base nos dados
        g1 = user_data['G1']
        g2 = user_data['G2']
        absences = user_data['absences']
        failures = user_data['failures']
        studytime = user_data['studytime']
        
        # Lógica para MLP (mais complexa)
        mlp_score = (g1 + g2) / 40
        mlp_score += studytime / 4 * 0.1
        mlp_score -= failures * 0.2
        mlp_score -= absences / 100 * 0.15
        mlp_score += random.uniform(-0.1, 0.1)  # Adicionar variação
        mlp_prob = max(0, min(1, mlp_score))
        
        # Lógica para Decision Tree (baseada em regras)
        dtc_score = 0.5  # Base
        if g1 >= 14 and g2 >= 14:
            dtc_score += 0.3
        elif g1 >= 10 and g2 >= 10:
            dtc_score += 0.1
        else:
            dtc_score -= 0.2
            
        if failures == 0:
            dtc_score += 0.2
        elif failures >= 2:
            dtc_score -= 0.3
            
        if absences <= 5:
            dtc_score += 0.1
        elif absences >= 15:
            dtc_score -= 0.2
            
        dtc_prob = max(0, min(1, dtc_score))
        
        # Sistema Fuzzy
        fuzzy_prob = self.predict_fuzzy(g1, g2, absences, failures)
        
        # Média ponderada
        final_prob = (mlp_prob * 0.4 + dtc_prob * 0.3 + fuzzy_prob * 0.3)
        status = "Aprovado" if final_prob > 0.5 else "Reprovado"
        
        return {
            'mlp_prob': mlp_prob,
            'dtc_prob': dtc_prob,
            'fuzzy_prob': fuzzy_prob,
            'probability': final_prob,
            'status': status
        }

# Instância global do modelo
model = SchoolPredictionModel()

