/* Conteúdo EXATO para o arquivo acesso_fortigate.js */

(function() {
    // Evita que o script seja executado mais de uma vez na mesma página
    if (document.getElementById('fortigate-access-modal')) {
        return;
    }

    // --- 1. FUNÇÃO PARA CONSTRUIR O HTML DO MODAL ---
    function createModal(preselectedIp) {
        // Estilos básicos para o modal
        // Note: É importante que todos os estilos estejam aqui ou injetados
        const style = `
            #fortigate-access-modal {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: #fff;
                border: 1px solid #ccc;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                padding: 20px;
                z-index: 99999;
                max-width: 350px;
                font-family: Arial, sans-serif;
            }
            #fortigate-access-modal label, #fortigate-access-modal input, #fortigate-access-modal select, #fortigate-access-modal button {
                display: block;
                width: 100%;
                margin-bottom: 10px;
                padding: 8px;
                box-sizing: border-box;
            }
            #fortigate-access-modal h3 {
                margin-top: 0;
                border-bottom: 1px solid #eee;
                padding-bottom: 10px;
            }
        `;

        // HTML da janela (Modal)
        const html = `
            <div id="fortigate-access-modal">
                <h3>🔒 Acesso ao FortiGate!!!</h3>
                <label for="fg-ip">Endereço IP:</label>
                <input type="text" id="fg-ip" value="${preselectedIp || ''}" placeholder="Ex: 192.168.1.1">
                
                <label for="fg-port-dropdown">Portas Comuns:</label>
                <select id="fg-port-dropdown">
                    <option value="8443">8443 (Recomendada)</option>
                    <option value="8444">8444</option>
                    <option value="40443">40443</option>
                    <option value="443">443</option>
                    <option value="">(Usar Porta Específica Abaixo)</option>
                </select>

                <label for="fg-port-specific">Porta Específica:</label>
                <input type="number" id="fg-port-specific" placeholder="Ex: 10443">
                
                <button id="fg-acessar">Acessar FortiGate (HTTPS)</button>
                <button id="fg-fechar" style="background-color: #eee; margin-top: 5px;">Fechar</button>
            </div>
        `;

        // Adiciona os estilos e o HTML ao corpo da página
        const styleTag = document.createElement('style');
        styleTag.id = 'fortigate-access-style'; // Adiciona um ID para remover depois
        styleTag.innerHTML = style;
        document.head.appendChild(styleTag);
        
        document.body.insertAdjacentHTML('beforeend', html);
    }

    // --- 2. FUNÇÃO PARA CAPTURAR IP SELECIONADO ---
    function getSelectedIp() {
        // Tenta capturar texto selecionado no DOM
        const selection = window.getSelection().toString().trim();
        
        // Regex simples para IP (v4)
        const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;

        if (selection && ipRegex.test(selection)) {
            return selection;
        }
        return null;
    }

    // --- 3. INICIALIZAÇÃO E LÓGICA DE EVENTOS ---
    
    // Captura o IP selecionado ao chamar o bookmarklet
    const initialIp = getSelectedIp();
    
    // Cria o modal com o IP pré-preenchido (se encontrado)
    createModal(initialIp);

    const modal = document.getElementById('fortigate-access-modal');
    const ipInput = document.getElementById('fg-ip');
    const portDropdown = document.getElementById('fg-port-dropdown');
    const portSpecific = document.getElementById('fg-port-specific');
    const accessButton = document.getElementById('fg-acessar');
    const closeButton = document.getElementById('fg-fechar');

    // Função para remover o modal e o estilo
    function removeModal() {
        modal.remove();
        const styleTag = document.getElementById('fortigate-access-style');
        if (styleTag) {
            styleTag.remove();
        }
    }

    // Lógica do botão ACESSAR
    accessButton.onclick = function() {
        const ip = ipInput.value.trim();
        let port;

        // Se houver uma porta específica digitada, use-a.
        if (portSpecific.value.trim() !== '') {
            port = portSpecific.value.trim();
        } else {
            // Caso contrário, use a porta do dropdown.
            port = portDropdown.value;
        }

        // Validação básica
        if (!ip) {
            alert('Por favor, digite um endereço IP.');
            return;
        }
        if (!port) {
             alert('Por favor, selecione uma porta ou digite uma porta específica.');
            return;
        }

        const url = `https://${ip}:${port}`;
        window.open(url, '_blank'); // Abre a URL em uma nova aba
        
        removeModal();
    };
    
    // Lógica do botão FECHAR
    closeButton.onclick = removeModal;
    
    // Lógica para desativar o campo específico se uma opção do dropdown for escolhida
    portDropdown.onchange = function() {
        if (portDropdown.value !== '') {
            portSpecific.disabled = true;
            portSpecific.value = '';
            portSpecific.placeholder = 'Desativado (Porta comum selecionada)';
        } else {
            portSpecific.disabled = false;
            portSpecific.placeholder = 'Ex: 10443';
        }
    };
    
    // Inicializa a desativação (se o valor padrão for selecionado)
    if (portDropdown.value !== '') {
        portSpecific.disabled = true;
        portSpecific.placeholder = 'Desativado (Porta comum selecionada)';
    }

})();

