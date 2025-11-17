// Aguarda o DOM estar completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Seleção dos Elementos do DOM ---
    // Seleciona os elementos principais que vamos manipular
    const studentForm = document.getElementById('student-form');
    const nameInput = document.getElementById('student-name');
    const note1Input = document.getElementById('note1');
    const note2Input = document.getElementById('note2');
    const note3Input = document.getElementById('note3');
    const tableBody = document.getElementById('student-table-body');

    // --- 2. Carregar Dados do localStorage (Opcional) ---
    // Tenta buscar os alunos salvos. Se não houver, inicia um array vazio.
    let students = JSON.parse(localStorage.getItem('students')) || [];

    // --- 3. Função para Salvar Dados no localStorage ---
    const saveStudents = () => {
        localStorage.setItem('students', JSON.stringify(students));
    };

    // --- 4. Função para Renderizar (Desenhar) a Tabela ---
    // Esta função limpa a tabela e a re-desenha com os dados do array 'students'
    const renderTable = () => {
        // Limpa o conteúdo atual do corpo da tabela
        tableBody.innerHTML = '';

        // Itera sobre cada aluno no array 'students'
        students.forEach(student => {
            // Cria uma nova linha (tr) na tabela
            const row = tableBody.insertRow();

            // Adiciona a classe de status (aprovado/reprovado) à linha inteira
            if (student.status === 'Aprovado') {
                row.classList.add('status-aprovado');
            } else {
                row.classList.add('status-reprovado');
            }

            // Insere as células (td) com os dados do aluno
            row.insertCell().textContent = student.name;
            row.insertCell().textContent = student.note1.toFixed(1); // Formata para 1 casa decimal
            row.insertCell().textContent = student.note2.toFixed(1);
            row.insertCell().textContent = student.note3.toFixed(1);
            row.insertCell().textContent = student.average.toFixed(2); // Média com 2 casas
            row.insertCell().textContent = student.status;
        });
    };

    // --- 5. Event Listener do Formulário ---
    // Define o que acontece quando o formulário é enviado
    studentForm.addEventListener('submit', (event) => {
        // Previne o comportamento padrão do formulário (que recarrega a página)
        event.preventDefault();

        // --- 5.1. Coleta e Validação dos Dados ---
        const name = nameInput.value.trim(); // .trim() remove espaços em branco
        
        // Converte as notas para números (parseFloat)
        const note1 = parseFloat(note1Input.value);
        const note2 = parseFloat(note2Input.value);
        const note3 = parseFloat(note3Input.value);

        // Validação: verifica se todos os campos estão preenchidos e são números válidos
        if (!name || isNaN(note1) || isNaN(note2) || isNaN(note3)) {
            alert('Por favor, preencha todos os campos com valores válidos.');
            return; // Para a execução se a validação falhar
        }

        // Validação: verifica se as notas estão no intervalo 0-10
        if (note1 < 0 || note1 > 10 || note2 < 0 || note2 > 10 || note3 < 0 || note3 > 10) {
            alert('As notas devem estar entre 0 e 10.');
            return;
        }

        // --- 5.2. Cálculo da Média e Situação ---
        // (Aqui usamos a fórmula corrigida com 3 notas)
        const average = (note1 + note2 + note3) / 3;
        
        // Operador Ternário para definir a situação
        const status = average >= 6 ? 'Aprovado' : 'Reprovado';

        // --- 5.3. Criação do Objeto Aluno ---
        const newStudent = {
            name: name,
            note1: note1,
            note2: note2,
            note3: note3,
            average: average,
            status: status
        };

        // --- 5.4. Atualização dos Dados e da Tela ---
        // Adiciona o novo aluno ao array
        students.push(newStudent);
        
        // Salva o array atualizado no localStorage
        saveStudents();
        
        // Re-desenha a tabela para incluir o novo aluno
        renderTable();

        // --- 5.5. Limpeza do Formulário ---
        // Limpa os campos do formulário para o próximo cadastro
        studentForm.reset();
        // Foca no campo "Nome" para facilitar o próximo cadastro (melhoria de usabilidade)
        nameInput.focus();
    });

    // --- 6. Renderização Inicial ---
    // Chama a função renderTable() assim que a página carrega
    // para exibir os alunos que já estavam salvos no localStorage.
    renderTable();
});