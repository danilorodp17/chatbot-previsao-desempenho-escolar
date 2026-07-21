# 🤖 Chatbot Inteligente para Previsão de Aprovação Escolar

Projeto desenvolvido em **Python**, **Flask**, **HTML**, **CSS** e **JavaScript** que utiliza conceitos de **Inteligência Artificial**, **Machine Learning** e **Lógica Fuzzy** para estimar as chances de aprovação de um estudante.

A aplicação apresenta uma interface em formato de chatbot, tornando a interação mais intuitiva. Durante a conversa, o usuário responde perguntas sobre seu desempenho acadêmico e, ao final, recebe uma previsão baseada na combinação de três abordagens de IA:

- 🧠 Rede Neural Artificial (MLP)
- 🌳 Árvore de Decisão (Decision Tree)
- 🔶 Sistema Fuzzy

---

## 🚀 Tecnologias Utilizadas

### Backend

- Python 3.x
- Flask
- Flask-CORS
- SQLAlchemy
- SQLite

### Frontend

- HTML5
- CSS3
- JavaScript

### Inteligência Artificial

- Multilayer Perceptron (MLP)
- Decision Tree
- Sistema Fuzzy
- Ensemble Learning (Média Ponderada)

---

## 📂 Estrutura do Projeto

```
Projeto
│
├── app.py
├── requirements.txt
│
├── database
│   └── app.db
│
├── src
│   ├── models
│   │   ├── prediction_model.py
│   │   └── user.py
│   │
│   └── routes
│       ├── prediction.py
│       └── user.py
│
├── static
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── robot_chatbot.png
│
└── README.md
```

---

# 📋 Funcionalidades

O sistema permite:

- ✅ Interface em formato de chatbot
- ✅ Conversação guiada com o usuário
- ✅ Coleta automática dos dados acadêmicos
- ✅ Previsão de aprovação escolar
- ✅ Probabilidade de aprovação
- ✅ Comparação entre três modelos inteligentes
- ✅ Resultado final baseado em Ensemble Learning
- ✅ Backend desenvolvido em Flask
- ✅ API REST para comunicação entre frontend e backend

---

# 🧠 Como funciona a Inteligência Artificial

O sistema utiliza três abordagens distintas para analisar o perfil do estudante.

## 🧠 1. Rede Neural Artificial (MLP)

O primeiro modelo simula uma Rede Neural Multicamadas.

São analisados fatores como:

- Nota G1
- Nota G2
- Tempo de estudo
- Número de faltas
- Número de reprovações

A saída é uma probabilidade entre **0 e 1** indicando a chance de aprovação.

---

## 🌳 2. Decision Tree

O segundo modelo utiliza regras semelhantes a uma Árvore de Decisão.

Exemplo:

```
Notas maiores que 14

↓

Maior chance de aprovação
```

Outro exemplo:

```
Muitas reprovações

↓

Redução da probabilidade
```

Esse modelo é totalmente baseado em regras.

---

## 🔶 3. Sistema Fuzzy

O terceiro modelo utiliza conceitos de **Lógica Fuzzy**, permitindo lidar com situações intermediárias.

São considerados:

- média das notas;
- quantidade de faltas;
- número de reprovações.

O resultado representa o grau de pertencimento à classe "Aprovado".

---

# 🎯 Ensemble Learning

Ao invés de utilizar apenas um algoritmo, o projeto combina os três modelos.

A probabilidade final é calculada através de uma média ponderada:

```
40% Rede Neural

+

30% Decision Tree

+

30% Sistema Fuzzy
```

Essa estratégia reduz erros individuais e aumenta a robustez da previsão.

---

# 📊 Fluxo da Aplicação

```text
Usuário

      │

      ▼

Chatbot

      │

      ▼

Coleta das respostas

      │

      ▼

MLP
Decision Tree
Sistema Fuzzy

      │

      ▼

Média Ponderada

      │

      ▼

Resultado Final

      │

      ▼

Probabilidade de Aprovação
```

---

# 💬 Interface do Chatbot

A aplicação inicia com uma tela de boas-vindas onde o estudante é informado sobre o funcionamento do sistema.

Após clicar em:

```
Iniciar Previsão
```

o chatbot conduz uma conversa solicitando informações como:

- Nota G1
- Nota G2
- Número de faltas
- Número de reprovações
- Tempo de estudo

Ao término da conversa, o sistema apresenta:

- Probabilidade de aprovação
- Resultado (Aprovado/Reprovado)
- Probabilidade individual de cada modelo

---

# 📈 Exemplo de Resultado

```
============================

Resultado da Previsão

============================

MLP

95%

Decision Tree

90%

Sistema Fuzzy

88%

----------------------------

Probabilidade Final

91%

Situação

✅ APROVADO
```

---

# ⚙️ API REST

O backend foi desenvolvido utilizando Flask.

Exemplo de fluxo:

```
Frontend

↓

POST /api/predict

↓

Servidor Flask

↓

Modelo Inteligente

↓

Resposta JSON

↓

Frontend
```

---

# ▶️ Como Executar

## 1. Clone o repositório

```bash
git clone https://github.com/danilorodp17/chatbot-previsao-escolar.git
```

---

## 2. Entre na pasta

```bash
cd chatbot-previsao-escolar
```

---

## 3. Instale as dependências

```bash
pip install -r requirements.txt
```

---

## 4. Execute a aplicação

```bash
python app.py
```

---

## 5. Acesse

```
http://localhost:5000
```

---

# 📚 Conceitos Aplicados

Durante o desenvolvimento foram utilizados conceitos de:

- Inteligência Artificial
- Machine Learning
- Redes Neurais Artificiais
- Decision Tree
- Sistema Fuzzy
- Ensemble Learning
- Desenvolvimento Web
- APIs REST
- Flask
- HTML5
- CSS3
- JavaScript
- Programação Orientada a Objetos
- Banco de Dados SQLite

---

# 💡 Possíveis Melhorias

- Integrar um modelo MLP treinado com Scikit-learn em vez da lógica simulada.
- Salvar o histórico das previsões em banco de dados.
- Implementar autenticação de usuários.
- Criar dashboards para professores e coordenadores.
- Adicionar gráficos de desempenho utilizando Chart.js.
- Disponibilizar a aplicação em nuvem (Render, Railway ou Heroku).
- Transformar o chatbot em uma Progressive Web App (PWA).
- Integrar modelos mais avançados, como Random Forest, XGBoost ou LightGBM.
- Permitir o upload de boletins escolares para análise automática.

---

# 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para demonstrar a aplicação de técnicas de Inteligência Artificial em um contexto educacional, oferecendo uma ferramenta interativa capaz de estimar o desempenho acadêmico de estudantes com base em indicadores de rendimento escolar.

Além de explorar conceitos de Machine Learning, o sistema integra desenvolvimento web full stack, APIs REST e interfaces conversacionais, proporcionando uma experiência prática e intuitiva para o usuário.

---

# 👨‍💻 Autor

**Danilo Rodrigues Parolin**

- GitHub: https://github.com/danilorodp17
- LinkedIn: https://www.linkedin.com/in/danilo-parolin/
