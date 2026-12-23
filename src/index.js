// função de link direto com whatsapp

function messagephone(telefone, mensagem = "") {
    const number = String(telefone).replace(/\D/g, "");
    if(!number) return null;
    const baseUrl = `https://wa.me/55${number}`;
    if (!mensagem.trim()) return baseUrl;
// retornar a url com a mensagem codificada
    return `${baseUrl}?text=${encodeURIComponent(mensagem)}`;

}
function openWhatsapp(telefone, mensagem = "Olá! Gostaria de solicitar um orcamento.") {
    const url = messagephone(telefone, mensagem);
    if(!url) return;
    
    window.open(url, "_blank" , "noopener, noreferrer");
}

document.getElementById("whatsapp-button").addEventListener("click", () => {
    openWhatsapp(
        "31975638449",
        "Olá! Gostaria de solicitar um orçamento."
    );
});
