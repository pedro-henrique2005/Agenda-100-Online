// ==========================================
// 1. SISTEMA DE CADASTRO
// ==========================================
function cadastrar() {
    
    // Captura os dados da tela usando os IDs exatos do seu HTML
    const email = document.getElementById('emailcadastro').value;
    const senha = document.getElementById('senhacadastro').value;
    const nome = document.getElementById('nome').value; 
    const sobrenome = document.getElementById('sobrenome').value; 
    const telefone = document.getElementById('telefone').value; 
    const dataNascimento = document.getElementById('datanasc').value; 
    const confirmacaoSenha = document.getElementById('confirmasenha').value;

    // Validação 1: Senhas iguais
    if (senha !== confirmacaoSenha) {
        alert('As senhas não coincidem. Por favor, tente novamente.');
        return; 
    }   
    
    // Validação 2: Campos obrigatórios vazios
    if (email === '' || senha === '' || nome === '') {
        alert('Por favor, preencha os campos obrigatórios (Nome, Email e Senha).');
        return; 
    }

    // AGORA SIM: Criamos o objeto dentro da função, no momento do clique
    const usuariosDados = {
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        senha: senha,
        telefone: telefone,
        dataNascimento: dataNascimento,
        compromissos: [] // Já cria uma lista vazia de tarefas para este usuário
    };

    // Salvamos usando o EMAIL como chave única para uma conta não apagar a outra
    localStorage.setItem(email, JSON.stringify(usuariosDados));

    alert('Cadastro realizado com sucesso!');
    // Redireciona para a tela de login para o usuário testar o acesso
    window.location.href = 'login.html';
}

// ==========================================
// 2. SISTEMA DE LOGIN
// ==========================================
function login() {
    // 1. Pega os valores da tela usando os IDs exatos do seu novo HTML
    const emailDigitado = document.getElementById('emaillogin').value.trim();
    const senhaDigitada = document.getElementById('senhalogin').value; 

    // Validação básica de campos vazios
    if (emailDigitado === '' || senhaDigitada === '') {
        alert('Por favor, preencha todos os campos.');
        return;
    }   

    // 2. Tenta buscar o usuário no LocalStorage usando o e-mail como chave
    const contaSalvaTexto = localStorage.getItem(emailDigitado);
    
    // Mostra no painel do desenvolvedor (F12) o que foi encontrado para te ajudar a debugar
    console.log("Tentando logar com:", emailDigitado);
    console.log("Conta encontrada no banco:", contaSalvaTexto);

    // Se não encontrar nenhuma conta com esse e-mail
    if (!contaSalvaTexto) {
        alert('E-mail não cadastrado! Por favor, registre-se primeiro.');
        return;
    }

    // 3. Transforma o texto JSON encontrado de volta em Objeto JavaScript
    const contaSalva = JSON.parse(contaSalvaTexto);

    // 4. A CONDICIONAL CENTRAL: Verifica se a senha bate
    if (contaSalva.senha === senhaDigitada) {
        alert(`Login efetuado com sucesso! Bem-vindo(a), ${contaSalva.nome}!`);
        
        // Salva na sessão quem está logado (útil para a página da agenda saber de quem são as tarefas)
        localStorage.setItem('usuarioLogado', emailDigitado);
        
        // Redireciona para a página da agenda
        window.location.href = '/pagapresenta/agenda.html'; 
    } else {
        alert('Senha incorreta. Tente novamente.');
    }
}
