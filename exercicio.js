function esperar(ms){
    return new Promise((resolve)=>{ setTimeout(resolve,ms)})
}

// Agora podemos usar async/await aqui dentro!
async function autenticarUsuario(email, senha) {
    await esperar(1000); // Aguarda 1 segundo de forma assíncrona
  
    if (email === "aluno@escola.com" && senha === "1234") {
      console.log("👤 Usuário autenticado com sucesso!");
      return { nome: "João Silva", id: 1 }; // Em funções async, 'return' equivale ao 'resolve'
    } else {
      throw "❌ Email ou senha incorretos."; // Em funções async, 'throw' equivale ao 'reject'
    }
  }
  
  async function buscarFavoritos(usuarioId) {
    await esperar(1500);
    console.log("📂 Buscando lista de favoritos...");
    return ["Sci-Fi", "Aventura", "Comédia"];
  }
  
  async function recomendarFilme(categorias) {
    await esperar(500);
    console.log("🎬 Gerando recomendação baseada em: " + categorias[0]);
    return "Interestelar";
  }
  
  async function carregarInterface() {
    console.log("🚀 Carregando sistema de streaming...");

    // 1. Tente (try) autenticar o usuário "aluno@escola.com" com a senha "1234"
    // 2. Aguarde (await) a autenticação para pegar o ID do usuário
    // 3. Aguarde buscar os favoritos usando esse ID
    // 4. Aguarde a recomendação de filme baseada nos favoritos
    // 5. Mostre o filme recomendado no console
    // 6. Capture (catch) qualquer erro e exiba na tela
    // 7. No final (finally), diga "Sessão encerrada."
      try{
    const user = await autenticarUsuario("aluno@escola.com", "1234")
    
    
    user.id
    
  }

  }
  
  carregarInterface();