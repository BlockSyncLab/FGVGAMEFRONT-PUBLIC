// Script para limpar cache do localStorage
console.log('🧹 Limpando cache do localStorage...');

// Limpar dados do usuário
localStorage.removeItem('user');
localStorage.removeItem('token');

console.log('✅ Cache limpo!');
console.log('🔄 Recarregue a página para fazer login novamente.');
console.log('📝 Isso forçará uma nova autenticação e carregamento dos dados atualizados do Firebase.'); 