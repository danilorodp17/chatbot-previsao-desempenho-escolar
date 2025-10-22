let currentQuestion = 0;
        let userData = {};
        
        const questions = [
            {
                key: 'sex',
                question: 'Qual é o seu sexo? (Digite M para Masculino ou F para Feminino)',
                validation: (answer) => ['M', 'F'].includes(answer.toUpperCase()),
                transform: (answer) => answer.toUpperCase()
            },
            {
                key: 'age',
                question: 'Qual é a sua idade?',
                validation: (answer) => !isNaN(answer) && parseInt(answer) >= 10 && parseInt(answer) <= 25,
                transform: (answer) => parseInt(answer)
            },
            {
                key: 'address',
                question: 'Onde você mora? (Digite U para Urbano ou R para Rural)',
                validation: (answer) => ['U', 'R'].includes(answer.toUpperCase()),
                transform: (answer) => answer.toUpperCase()
            },
            {
                key: 'studytime',
                question: 'Quanto tempo você dedica aos estudos por semana?\n1 - Menos de 2 horas\n2 - Entre 2 e 5 horas\n3 - Entre 5 e 10 horas\n4 - Mais de 10 horas\n\nDigite o número correspondente:',
                validation: (answer) => ['1', '2', '3', '4'].includes(answer),
                transform: (answer) => parseInt(answer)
            },
            {
                key: 'failures',
                question: 'Quantas reprovações você teve anteriormente? (Digite um número)',
                validation: (answer) => !isNaN(answer) && parseInt(answer) >= 0 && parseInt(answer) <= 10,
                transform: (answer) => parseInt(answer)
            },
            {
                key: 'absences',
                question: 'Quantas faltas você teve no último período? (Digite um número)',
                validation: (answer) => !isNaN(answer) && parseInt(answer) >= 0 && parseInt(answer) <= 100,
                transform: (answer) => parseInt(answer)
            },
            {
                key: 'G1',
                question: 'Qual foi sua nota G1 (primeira avaliação)? (Digite um número de 0 a 20)',
                validation: (answer) => !isNaN(answer) && parseFloat(answer) >= 0 && parseFloat(answer) <= 20,
                transform: (answer) => parseFloat(answer)
            },
            {
                key: 'G2',
                question: 'Qual foi sua nota G2 (segunda avaliação)? (Digite um número de 0 a 20)',
                validation: (answer) => !isNaN(answer) && parseFloat(answer) >= 0 && parseFloat(answer) <= 20,
                transform: (answer) => parseFloat(answer)
            }
        ];

        function startChat() {
            document.getElementById('welcome-screen').style.display = 'none';
            document.getElementById('chat-screen').classList.add('active');
            
            addBotMessage('Olá! Vou fazer algumas perguntas para prever suas chances de aprovação. Vamos começar!');
            setTimeout(() => {
                askNextQuestion();
            }, 1000);
        }

        function addBotMessage(message) {
            const messagesContainer = document.getElementById('chat-messages');
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message';
            messageDiv.innerHTML = `<div class="bot-message">${message.replace(/\n/g, '<br>')}</div>`;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function addUserMessage(message) {
            const messagesContainer = document.getElementById('chat-messages');
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message';
            messageDiv.innerHTML = `<div class="user-message">${message}</div>`;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function askNextQuestion() {
            if (currentQuestion < questions.length) {
                const question = questions[currentQuestion];
                addBotMessage(question.question);
                document.getElementById('chat-input').focus();
            } else {
                finishQuestionnaire();
            }
        }

        function sendMessage() {
            const input = document.getElementById('chat-input');
            const message = input.value.trim();
            
            if (message === '') return;
            
            addUserMessage(message);
            input.value = '';
            
            if (currentQuestion < questions.length) {
                const question = questions[currentQuestion];
                
                if (question.validation(message)) {
                    userData[question.key] = question.transform(message);
                    currentQuestion++;
                    
                    setTimeout(() => {
                        addBotMessage('Perfeito! Próxima pergunta...');
                        setTimeout(askNextQuestion, 500);
                    }, 500);
                } else {
                    setTimeout(() => {
                        addBotMessage('Resposta inválida. Por favor, tente novamente seguindo as instruções.');
                    }, 500);
                }
            }
        }

        function finishQuestionnaire() {
            addBotMessage('Obrigado pelas respostas! Agora vou processar seus dados e gerar a previsão...');
            
            // Simulação de resposta da API
            setTimeout(() => {
                // Dados simulados para demonstração
                const mockResponse = {
                    success: true,
                    data: {
                        status: userData.G1 + userData.G2 > 20 ? 'Aprovado' : 'Reprovado',
                        final_prob: Math.min(0.95, (userData.G1 + userData.G2) / 40),
                        mlp_prob: Math.min(0.95, (userData.G1 + userData.G2) / 40),
                        dtc_prob: Math.min(0.95, (userData.G1 + userData.G2) / 40),
                        fuzzy_prob: Math.min(0.95, (userData.G1 + userData.G2) / 40)
                    }
                };
                
                if (mockResponse.success) {
                    showResults(mockResponse.data);
                } else {
                    addBotMessage('Erro ao processar a previsão: ' + mockResponse.error);
                }
            }, 2000);
        }

        function showResults(data) {
            document.getElementById('chat-screen').classList.remove('active');
            document.getElementById('result-screen').style.display = 'block';

            const resultDiv = document.getElementById('result-content');
            const statusClass = data.status === 'Aprovado' ? 'approved' : 'rejected';
            const statusEmoji = data.status === 'Aprovado' ? '✅' : '❌';
            
            resultDiv.innerHTML = `
                <div class="result-status">
                    <p class="probability ${statusClass}">
                        ${(data.final_prob * 100).toFixed(2)}%
                    </p>
                    <p class="status-text ${statusClass}">
                        ${data.status} ${statusEmoji}
                    </p>
                </div>
                
                <div class="data-summary">
                    <h3>📋 Dados Informados</h3>
                    <ul>
                        <li><strong>Sexo:</strong> ${userData.sex === 'M' ? 'Masculino' : 'Feminino'}</li>
                        <li><strong>Idade:</strong> ${userData.age} anos</li>
                        <li><strong>Endereço:</strong> ${userData.address === 'U' ? 'Urbano' : 'Rural'}</li>
                        <li><strong>Tempo de estudo:</strong> ${getStudyTimeDescription(userData.studytime)}</li>
                        <li><strong>Reprovações anteriores:</strong> ${userData.failures}</li>
                        <li><strong>Faltas:</strong> ${userData.absences}</li>
                        <li><strong>Nota G1:</strong> ${userData.G1.toFixed(1)}</li>
                        <li><strong>Nota G2:</strong> ${userData.G2.toFixed(1)}</li>
                    </ul>
                </div>
                
                <div class="model-influence">
                    <h3>🔍 Influência dos Modelos</h3>
                    <ul>
                        <li>
                            <strong>MLP (Rede Neural):</strong> ${(data.mlp_prob * 100).toFixed(2)}%<br>
                            <span style="color: #666;">${getMlpInfluence(data.mlp_prob)}</span>
                        </li>
                        <li>
                            <strong>Árvore de Decisão:</strong> ${(data.dtc_prob * 100).toFixed(2)}%<br>
                            <span style="color: #666;">${getDtcInfluence(data.dtc_prob)}</span>
                        </li>
                        <li>
                            <strong>Sistema Fuzzy:</strong> ${(data.fuzzy_prob * 100).toFixed(2)}%<br>
                            <span style="color: #666;">${getFuzzyInfluence(data.fuzzy_prob)}</span>
                        </li>
                    </ul>
                </div>
                
                ${generateTipsSection(data.status, data.final_prob)}
            `;
        }

        function getStudyTimeDescription(time) {
            switch (time) {
                case 1: return 'Menos de 2 horas';
                case 2: return 'Entre 2 e 5 horas';
                case 3: return 'Entre 5 e 10 horas';
                case 4: return 'Mais de 10 horas';
                default: return '';
            }
        }

        function getMlpInfluence(prob) {
            if (prob > 0.7) return 'A rede neural identificou padrões consistentes de sucesso acadêmico em seu perfil.';
            if (prob < 0.3) return 'A rede neural detectou padrões que indicam necessidade de maior atenção aos estudos.';
            return 'A rede neural identificou um perfil com potencial, mas que requer consistência para garantir aprovação.';
        }

        function getDtcInfluence(prob) {
            if (prob > 0.7) return 'As regras de decisão indicam que suas notas e frequência estão no caminho certo para aprovação.';
            if (prob < 0.3) return 'As regras de decisão apontam que fatores como notas, faltas ou reprovações anteriores impactam negativamente.';
            return 'As regras de decisão mostram que você está em uma zona intermediária, onde pequenas melhorias podem fazer diferença.';
        }

        function getFuzzyInfluence(prob) {
            if (prob > 0.7) return 'O sistema fuzzy avalia seu desempenho geral como consistente e promissor para aprovação.';
            if (prob < 0.3) return 'O sistema fuzzy identifica que seu desempenho atual requer atenção em múltiplas áreas.';
            return 'O sistema fuzzy indica que você está em um ponto de equilíbrio, onde esforço adicional pode elevar suas chances.';
        }

        function generateTipsSection(status, probability) {
            const isApproved = status === 'Aprovado';
            const sectionClass = isApproved ? 'approved-tips' : 'rejected-tips';
            const icon = isApproved ? '🎉' : '💡';
            const title = isApproved ? 'Parabéns! Continue assim!' : 'Dicas para Melhorar';
            
            let content = '';
            let tips = [];

            if (isApproved) {
                content = 'Excelente trabalho! Seus dados indicam um bom desempenho acadêmico. Continue mantendo esse ritmo e busque sempre melhorar!';
                
                tips.push('Mantenha a consistência nos estudos e na frequência às aulas.');
                tips.push('Continue dedicando tempo adequado para revisar o conteúdo.');
                tips.push('Busque aprofundar seus conhecimentos nas áreas que tem mais facilidade.');
                
                if (userData.studytime < 3) {
                    tips.push('Considere aumentar gradualmente seu tempo de estudo para consolidar ainda mais seu aprendizado.');
                }
                
                if (userData.absences > 5) {
                    tips.push('Tente reduzir suas faltas para não perder conteúdo importante das aulas.');
                }
                
                tips.push('Estabeleça metas de melhoria contínua para alcançar resultados ainda melhores.');
            } else {
                content = 'Não desanime! A previsão indica áreas que precisam de atenção. Com dedicação e as estratégias certas, você pode reverter essa situação.';
                
                // Análise de notas
                const avgGrade = (userData.G1 + userData.G2) / 2;
                if (avgGrade < 10) {
                    tips.push('<strong>Notas baixas:</strong> Suas notas G1 e G2 estão abaixo da média. Busque ajuda de professores, participe de grupos de estudo e dedique mais tempo às matérias com dificuldade.');
                }
                
                // Análise de faltas
                if (userData.absences > 10) {
                    tips.push('<strong>Alto número de faltas:</strong> Você teve ' + userData.absences + ' faltas. A presença é fundamental para o aprendizado. Organize sua rotina para garantir frequência regular.');
                }
                
                // Análise de reprovações
                if (userData.failures > 0) {
                    tips.push('<strong>Reprovações anteriores:</strong> Você teve ' + userData.failures + ' reprovação(ões) anterior(es). Identifique os padrões que levaram a isso e trabalhe para mudá-los.');
                }
                
                // Análise de tempo de estudo
                if (userData.studytime < 2) {
                    tips.push('<strong>Pouco tempo de estudo:</strong> Seu tempo de estudo é inferior a 5 horas semanais. Tente aumentar gradualmente para 5-10 horas, focando em revisões e aprofundamento.');
                }
                
                // Análise de endereço (geralmente alunos rurais têm mais dificuldade de acesso)
                if (userData.address === 'R') {
                    tips.push('<strong>Endereço rural:</strong> Alunos de áreas rurais podem enfrentar desafios de acesso. Busque recursos online, bibliotecas ou grupos de estudo próximos.');
                }

                tips.push('Crie um plano de estudos: organize seu tempo, defina metas realistas e revise o conteúdo regularmente.');
                tips.push('Busque apoio: converse com professores, orientadores ou colegas para obter ajuda nas disciplinas que você tem mais dificuldade.');
                tips.push('Cuide da sua saúde: uma boa alimentação, sono adequado e atividades físicas contribuem para um melhor desempenho acadêmico.');
            }

            return `
                <div class="tips-section ${sectionClass}">
                    <h3>${icon} ${title}</h3>
                    <p>${content}</p>
                    <ul>
                        ${tips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        function newPrediction() {
            currentQuestion = 0;
            userData = {};
            document.getElementById('chat-messages').innerHTML = ''; // Limpa as mensagens do chat
            document.getElementById('result-screen').style.display = 'none';
            document.getElementById('welcome-screen').style.display = 'flex'; // Volta para a tela inicial
        }

        function goHome() {
            currentQuestion = 0;
            userData = {};
            document.getElementById('chat-messages').innerHTML = ''; // Limpa as mensagens do chat
            document.getElementById('result-screen').style.display = 'none';
            document.getElementById('welcome-screen').style.display = 'flex'; // Volta para a tela inicial
        }

        document.getElementById('chat-input').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });