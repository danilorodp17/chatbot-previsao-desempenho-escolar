# 🧠 Chatbot Interativo para Previsão de Desempenho Escolar

Um sistema inteligente que utiliza **Redes Neurais Artificiais (MLP)**, **Árvore de Decisão** e **Lógica Fuzzy** para prever o desempenho acadêmico de estudantes com base em características demográficas, sociais e acadêmicas.

## 🎯 Objetivo

Prever se um estudante será **aprovado** (nota final ≥ 10) ou **reprovado** (nota final < 10) utilizando um ensemble de três modelos de Machine Learning, oferecendo explicações detalhadas de cada modelo.

## 📊 Dataset

- **Fonte:** UCI Machine Learning Repository (student-por.csv)
- **Registros:** 649 estudantes
- **Variáveis:** 33 características incluindo:
  - Dados demográficos (sexo, idade, endereço)
  - Informações familiares (educação dos pais, status familiar)
  - Dados acadêmicos (notas anteriores, faltas, reprovações)
  - Comportamento (tempo de estudo, atividades extracurriculares, consumo de álcool)

## 🤖 Modelos Utilizados

### 1. **Rede Neural Artificial (MLP)**
- Captura padrões complexos e não-lineares nos dados
- Acurácia: 88.2%
- Ideal para identificar relações sofisticadas entre variáveis

### 2. **Árvore de Decisão**
- Fornece regras interpretáveis e claras
- Calibrada para melhorar confiabilidade das probabilidades
- Excelente para explicabilidade

### 3. **Sistema Fuzzy**
- Utiliza lógica nebulosa para modelar incertezas
- Considera notas e frequência em termos linguísticos (baixo, médio, alto)
- Oferece perspectiva humanizada das previsões

## 🌐 Interface Web

A aplicação oferece uma interface interativa onde o usuário pode:

1. **Inserir dados do estudante** através de um formulário intuitivo
2. **Receber previsão** com probabilidade de aprovação
3. **Visualizar explicações** de cada modelo
4. **Entender a influência** de cada modelo na decisão final

## 🚀 Como Usar

### Requisitos
- Python 3.8+
- pip (gerenciador de pacotes)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/chatbot-previsao-desempenho-escolar.git
cd chatbot-previsao-desempenho-escolar
