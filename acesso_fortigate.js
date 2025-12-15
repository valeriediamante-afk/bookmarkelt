/* Conteúdo do acesso_fortigate.js */
(function() {
    function createModal(preselectedIp) {
        // Estilos básicos para o modal (omitido aqui por brevidade)
        const style = `#fg-modal-host{...} #fg-modal-host button{...}`;
        // HTML da janela (Modal)
        const html = `<div id="fg-modal-host"><h3>🔒 Acesso ao FortiGate</h3>...</div>`;
        
        const styleTag = document.createElement('style');
        styleTag.innerHTML = style;
        document.head.appendChild(styleTag);
        
        document.body.insertAdjacentHTML('beforeend', html);
    }
    // ... (restante do script de lógica e eventos)
})();
// **Use o script completo que eu forneci anteriormente, apenas salvando-o neste arquivo.**
