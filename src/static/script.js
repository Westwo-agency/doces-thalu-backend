// ========================================
// Dados Pré-Cadastrados
// ========================================

const PRODUTOS = [
    { id: 1, nome: "Brownie Tradicional", preco: 8.00 },
    { id: 2, nome: "Brownie Nutella", preco: 10.00 },
    { id: 3, nome: "Brownie Maracujá", preco: 9.00 },
    { id: 4, nome: "Brownie Prestígio", preco: 9.00 },
    { id: 5, nome: "Brownie Brigadeiro", preco: 9.00 },
    { id: 6, nome: "Brownie Paçoca", preco: 9.00 },
    { id: 7, nome: "Brownie Doce de Leite", preco: 9.00 },
    { id: 8, nome: "Mousse Limão", preco: 7.00 },
    { id: 9, nome: "Mousse Chocolate", preco: 7.00 },
    { id: 10, nome: "Mousse Ninho com Nutella", preco: 8.00 },
    { id: 11, nome: "Torta Cookie com Nutella", preco: 12.00 },
    { id: 12, nome: "Torta Cookie Kinder", preco: 12.00 },
    { id: 13, nome: "Torta Brownie", preco: 14.00 },
    { id: 14, nome: "Torta Whisky", preco: 15.00 },
    { id: 15, nome: "Biscoito de Ninho com Chocolate Branco", preco: 6.00 },
    { id: 16, nome: "Coxinha de Brigadeiro com Morango", preco: 7.00 },
    { id: 17, nome: "Café (em cápsula)", preco: 5.00 },
    { id: 18, nome: "Água", preco: 3.00 }
];

// ========================================
// Variáveis Globais
// ========================================

let eventos = [];
let eventoAtual = null;
let eventoSelecionadoId = null;

// ========================================
// Inicialização
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    carregarEventos();
    inicializarAbas();
    inicializarFormulario();
    carregarProdutosPlanejamento();
    atualizarListaEventos();
    atualizarSelectEventos();
});

// ========================================
// Gerenciamento de Abas
// ========================================

function inicializarAbas() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            abrirAba(tabName);
        });
    });
}

function abrirAba(tabName) {
    // Remover classe active de todos os botões e conteúdos
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Adicionar classe active ao botão e conteúdo selecionados
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Atualizar dados se necessário
    if (tabName === 'eventos') {
        atualizarListaEventos();
    } else if (tabName === 'registro-vendas') {
        atualizarSelectEventos();
    }
}

// ========================================
// Gerenciamento de LocalStorage
// ========================================

function carregarEventos() {
    const eventosStorage = localStorage.getItem('docesThalu_eventos');
    if (eventosStorage) {
        eventos = JSON.parse(eventosStorage);
    }
}

function salvarEventosStorage() {
    localStorage.setItem('docesThalu_eventos', JSON.stringify(eventos));
}

// ========================================
// Formulário de Novo Evento
// ========================================

function inicializarFormulario() {
    const form = document.getElementById('form-evento');
    
    // Listeners para cálculos automáticos
    document.getElementById('distancia-km').addEventListener('input', calcularCustoCombustivel);
    document.getElementById('valor-combustivel').addEventListener('input', calcularCustoCombustivel);
    document.getElementById('consumo-veiculo').addEventListener('input', calcularCustoCombustivel);
    document.getElementById('num-ajudantes').addEventListener('input', calcularTotalCustos);
    document.getElementById('valor-ajudante').addEventListener('input', calcularTotalCustos);
    document.getElementById('custos-extras').addEventListener('input', calcularTotalCustos);
    
    // Submit do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        salvarEvento();
    });
}

function calcularCustoCombustivel() {
    const distancia = parseFloat(document.getElementById('distancia-km').value) || 0;
    const valorCombustivel = parseFloat(document.getElementById('valor-combustivel').value) || 0;
    const consumo = parseFloat(document.getElementById('consumo-veiculo').value) || 10;
    
    const custoCombustivel = (distancia / consumo) * valorCombustivel;
    
    document.getElementById('custo-combustivel-calc').textContent = custoCombustivel.toFixed(2);
    calcularTotalCustos();
}

function calcularTotalCustos() {
    const custoCombustivel = parseFloat(document.getElementById('custo-combustivel-calc').textContent) || 0;
    const numAjudantes = parseFloat(document.getElementById('num-ajudantes').value) || 0;
    const valorAjudante = parseFloat(document.getElementById('valor-ajudante').value) || 0;
    const custosExtras = parseFloat(document.getElementById('custos-extras').value) || 0;
    
    const custoAjudantes = numAjudantes * valorAjudante;
    const totalCustos = custoCombustivel + custoAjudantes + custosExtras;
    
    document.getElementById('total-custos-calc').textContent = totalCustos.toFixed(2);
}

function carregarProdutosPlanejamento() {
    const container = document.getElementById('produtos-planejamento');
    container.innerHTML = '';
    
    PRODUTOS.forEach(produto => {
        const div = document.createElement('div');
        div.className = 'produto-item';
        div.innerHTML = `
            <label>${produto.nome}</label>
            <div class="produto-preco">R$ ${produto.preco.toFixed(2)}</div>
            <input type="number" 
                   id="produto-${produto.id}" 
                   min="0" 
                   value="0" 
                   placeholder="Quantidade">
        `;
        container.appendChild(div);
    });
}

async function salvarEvento() {
    // Coletar dados do formulário
    const evento = {
        id: Date.now(),
        nome: document.getElementById('nome-evento').value,
        enderecoEvento: document.getElementById('endereco-evento').value,
        enderecoPartida: document.getElementById('endereco-partida').value,
        valorCombustivel: parseFloat(document.getElementById('valor-combustivel').value),
        consumoVeiculo: parseFloat(document.getElementById('consumo-veiculo').value),
        distanciaKm: parseFloat(document.getElementById('distancia-km').value),
        custoCombustivel: parseFloat(document.getElementById('custo-combustivel-calc').textContent),
        numAjudantes: parseInt(document.getElementById('num-ajudantes').value) || 0,
        valorAjudante: parseFloat(document.getElementById('valor-ajudante').value) || 0,
        custosExtras: parseFloat(document.getElementById('custos-extras').value) || 0,
        totalCustos: parseFloat(document.getElementById('total-custos-calc').textContent),
        produtos: [],
        vendas: null,
        dataCriacao: new Date().toISOString()
    };
    
    // Coletar produtos planejados
    PRODUTOS.forEach(produto => {
        const quantidade = parseInt(document.getElementById(`produto-${produto.id}`).value) || 0;
        evento.produtos.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidadeLevada: quantidade,
            quantidadeVendida: 0
        });
    });
    
    // Adicionar evento à lista local
    eventos.push(evento);
    salvarEventosStorage();
    
    // Enviar para a API do Google Sheets
    try {
        const response = await fetch('/api/eventos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: evento.id,
                dataCriacao: evento.dataCriacao,
                nome: evento.nome,
                enderecoEvento: evento.enderecoEvento,
                enderecoPartida: evento.enderecoPartida,
                distanciaKm: evento.distanciaKm,
                custoCombustivel: evento.custoCombustivel,
                custoAjudantes: evento.numAjudantes * evento.valorAjudante,
                custosExtras: evento.custosExtras,
                totalCustos: evento.totalCustos,
                totalVendas: 0,
                lucroLiquido: 0,
                dataRegistroVendas: '',
                produtos: evento.produtos
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Evento salvo com sucesso no Google Sheets!');
        } else {
            alert('Evento salvo localmente, mas houve um erro ao salvar no Google Sheets: ' + result.message);
        }
    } catch (error) {
        console.error('Erro ao enviar para API:', error);
        alert('Evento salvo localmente, mas não foi possível conectar ao Google Sheets.');
    }
    
    limparFormulario();
    abrirAba('eventos');
}

function limparFormulario() {
    document.getElementById('form-evento').reset();
    document.getElementById('consumo-veiculo').value = 10;
    document.getElementById('custo-combustivel-calc').textContent = '0.00';
    document.getElementById('total-custos-calc').textContent = '0.00';
    
    PRODUTOS.forEach(produto => {
        document.getElementById(`produto-${produto.id}`).value = 0;
    });
}

// ========================================
// Lista de Eventos
// ========================================

function atualizarListaEventos() {
    const container = document.getElementById('eventos-lista');
    const emptyState = document.getElementById('eventos-vazio');
    
    if (eventos.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    emptyState.style.display = 'none';
    container.innerHTML = '';
    
    eventos.forEach(evento => {
        const card = document.createElement('div');
        card.className = 'evento-card';
        card.onclick = () => abrirDetalhesEvento(evento.id);
        
        const status = evento.vendas ? 'concluido' : 'planejado';
        const statusTexto = evento.vendas ? 'Concluído' : 'Planejado';
        
        const dataFormatada = new Date(evento.dataCriacao).toLocaleDateString('pt-BR');
        
        card.innerHTML = `
            <h3>${evento.nome}</h3>
            <p><strong>📍 Local:</strong> ${evento.enderecoEvento}</p>
            <p><strong>📅 Data:</strong> ${dataFormatada}</p>
            <p><strong>💰 Custos:</strong> R$ ${evento.totalCustos.toFixed(2)}</p>
            ${evento.vendas ? `<p><strong>💵 Vendas:</strong> R$ ${evento.vendas.totalVendas.toFixed(2)}</p>` : ''}
            ${evento.vendas ? `<p><strong>📊 Lucro:</strong> R$ ${evento.vendas.lucroLiquido.toFixed(2)}</p>` : ''}
            <span class="evento-status status-${status}">${statusTexto}</span>
        `;
        
        container.appendChild(card);
    });
}

// ========================================
// Detalhes do Evento (Modal)
// ========================================

function abrirDetalhesEvento(eventoId) {
    const evento = eventos.find(e => e.id === eventoId);
    if (!evento) return;
    
    eventoAtual = evento;
    
    const modal = document.getElementById('modal-evento');
    const conteudo = document.getElementById('evento-detalhes-conteudo');
    
    let html = `
        <h2>${evento.nome}</h2>
        <div class="evento-info">
            <p><strong>📍 Endereço do Evento:</strong> ${evento.enderecoEvento}</p>
            <p><strong>🚗 Endereço de Partida:</strong> ${evento.enderecoPartida}</p>
            <p><strong>📏 Distância:</strong> ${evento.distanciaKm} km</p>
            <p><strong>⛽ Custo de Combustível:</strong> R$ ${evento.custoCombustivel.toFixed(2)}</p>
            <p><strong>👥 Ajudantes:</strong> ${evento.numAjudantes} × R$ ${evento.valorAjudante.toFixed(2)} = R$ ${(evento.numAjudantes * evento.valorAjudante).toFixed(2)}</p>
            <p><strong>💸 Custos Extras:</strong> R$ ${evento.custosExtras.toFixed(2)}</p>
            <p><strong>💰 Total de Custos:</strong> R$ ${evento.totalCustos.toFixed(2)}</p>
        </div>
        
        <h3>🍫 Produtos Planejados</h3>
        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Produto</th>
                        <th>Preço</th>
                        <th>Quantidade</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            html += `
                <tr>
                    <td>${produto.nome}</td>
                    <td>R$ ${produto.preco.toFixed(2)}</td>
                    <td>${produto.quantidadeLevada}</td>
                </tr>
            `;
        }
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    if (evento.vendas) {
        html += `
            <h3>📊 Resultados de Vendas</h3>
            <div class="resultados-card">
                <div class="resultado-item">
                    <span>Total de Vendas:</span>
                    <strong class="text-success">R$ ${evento.vendas.totalVendas.toFixed(2)}</strong>
                </div>
                <div class="resultado-item">
                    <span>Total de Custos:</span>
                    <strong>R$ ${evento.totalCustos.toFixed(2)}</strong>
                </div>
                <div class="resultado-item destaque-lucro">
                    <span>Lucro Líquido:</span>
                    <strong>R$ ${evento.vendas.lucroLiquido.toFixed(2)}</strong>
                </div>
            </div>
            
            <h3>📋 Detalhamento por Produto</h3>
            <div class="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>Produto</th>
                            <th>Levada</th>
                            <th>Vendida</th>
                            <th>Sobras</th>
                            <th>Receita</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        evento.produtos.forEach(produto => {
            if (produto.quantidadeLevada > 0) {
                const sobras = produto.quantidadeLevada - produto.quantidadeVendida;
                const receita = produto.quantidadeVendida * produto.preco;
                html += `
                    <tr>
                        <td>${produto.nome}</td>
                        <td>${produto.quantidadeLevada}</td>
                        <td>${produto.quantidadeVendida}</td>
                        <td>${sobras}</td>
                        <td>R$ ${receita.toFixed(2)}</td>
                    </tr>
                `;
            }
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
    }
    
    conteudo.innerHTML = html;
    modal.classList.add('active');
}

function fecharDetalhesEvento() {
    document.getElementById('modal-evento').classList.remove('active');
    eventoAtual = null;
}

function excluirEvento() {
    if (!eventoAtual) return;
    
    if (confirm(`Tem certeza que deseja excluir o evento "${eventoAtual.nome}"?`)) {
        eventos = eventos.filter(e => e.id !== eventoAtual.id);
        salvarEventosStorage();
        fecharDetalhesEvento();
        atualizarListaEventos();
        atualizarSelectEventos();
        alert('Evento excluído com sucesso!');
    }
}

// ========================================
// Registro de Vendas
// ========================================

function atualizarSelectEventos() {
    const select = document.getElementById('select-evento');
    select.innerHTML = '<option value="">-- Escolha um evento --</option>';
    
    eventos.forEach(evento => {
        const option = document.createElement('option');
        option.value = evento.id;
        option.textContent = evento.nome;
        select.appendChild(option);
    });
    
    select.addEventListener('change', function() {
        const eventoId = parseInt(this.value);
        if (eventoId) {
            carregarEventoParaVendas(eventoId);
        } else {
            document.getElementById('vendas-form').style.display = 'none';
        }
    });
}

function carregarEventoParaVendas(eventoId) {
    const evento = eventos.find(e => e.id === eventoId);
    if (!evento) return;
    
    eventoSelecionadoId = eventoId;
    
    // Mostrar formulário
    document.getElementById('vendas-form').style.display = 'block';
    
    // Atualizar informações do evento
    document.getElementById('vendas-evento-nome').textContent = evento.nome;
    document.getElementById('vendas-evento-detalhes').textContent = 
        `${evento.enderecoEvento} • ${evento.distanciaKm} km • R$ ${evento.totalCustos.toFixed(2)} em custos`;
    
    // Carregar produtos para registro de vendas
    const container = document.getElementById('produtos-vendas');
    container.innerHTML = '';
    
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            const div = document.createElement('div');
            div.className = 'produto-item';
            div.innerHTML = `
                <label>${produto.nome}</label>
                <div class="produto-preco">R$ ${produto.preco.toFixed(2)}</div>
                <div class="produto-info">Levada: ${produto.quantidadeLevada}</div>
                <input type="number" 
                       id="venda-${produto.id}" 
                       min="0" 
                       max="${produto.quantidadeLevada}"
                       value="${produto.quantidadeVendida}" 
                       placeholder="Quantidade vendida"
                       oninput="calcularResultados()">
                <div class="produto-info">Sobras: <span id="sobra-${produto.id}">${produto.quantidadeLevada - produto.quantidadeVendida}</span></div>
            `;
            container.appendChild(div);
        }
    });
    
    // Atualizar informações de custos
    document.getElementById('resultado-distancia').textContent = `${evento.distanciaKm} km`;
    document.getElementById('resultado-combustivel').textContent = `R$ ${evento.custoCombustivel.toFixed(2)}`;
    document.getElementById('resultado-ajudantes').textContent = `R$ ${(evento.numAjudantes * evento.valorAjudante).toFixed(2)}`;
    document.getElementById('resultado-extras').textContent = `R$ ${evento.custosExtras.toFixed(2)}`;
    document.getElementById('resultado-total-custos').textContent = `R$ ${evento.totalCustos.toFixed(2)}`;
    
    calcularResultados();
}

function calcularResultados() {
    if (!eventoSelecionadoId) return;
    
    const evento = eventos.find(e => e.id === eventoSelecionadoId);
    if (!evento) return;
    
    let totalVendas = 0;
    
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            const inputVenda = document.getElementById(`venda-${produto.id}`);
            const quantidadeVendida = parseInt(inputVenda.value) || 0;
            const sobras = produto.quantidadeLevada - quantidadeVendida;
            
            // Atualizar sobras
            const sobraSpan = document.getElementById(`sobra-${produto.id}`);
            if (sobraSpan) {
                sobraSpan.textContent = sobras;
            }
            
            // Calcular receita
            const receita = quantidadeVendida * produto.preco;
            totalVendas += receita;
        }
    });
    
    const lucroLiquido = totalVendas - evento.totalCustos;
    
    // Atualizar display
    document.getElementById('resultado-vendas').textContent = `R$ ${totalVendas.toFixed(2)}`;
    document.getElementById('resultado-lucro').textContent = `R$ ${lucroLiquido.toFixed(2)}`;
    
    // Mudar cor do lucro
    const lucroElement = document.getElementById('resultado-lucro').parentElement;
    if (lucroLiquido >= 0) {
        lucroElement.style.backgroundColor = '#4CAF50';
    } else {
        lucroElement.style.backgroundColor = '#E53935';
    }
    
    // Atualizar tabela de detalhamento
    atualizarTabelaDetalhamento(evento, totalVendas);
}

function atualizarTabelaDetalhamento(evento, totalVendas) {
    const tbody = document.getElementById('tabela-detalhamento-body');
    tbody.innerHTML = '';
    
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            const inputVenda = document.getElementById(`venda-${produto.id}`);
            const quantidadeVendida = parseInt(inputVenda.value) || 0;
            const sobras = produto.quantidadeLevada - quantidadeVendida;
            const receita = quantidadeVendida * produto.preco;
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${produto.nome}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td>${produto.quantidadeLevada}</td>
                <td>${quantidadeVendida}</td>
                <td>${sobras}</td>
                <td>R$ ${receita.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);
        }
    });
}

async function salvarVendas() {
    if (!eventoSelecionadoId) return;
    
    const evento = eventos.find(e => e.id === eventoSelecionadoId);
    if (!evento) return;
    
    let totalVendas = 0;
    
    // Atualizar quantidades vendidas
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            const inputVenda = document.getElementById(`venda-${produto.id}`);
            const quantidadeVendida = parseInt(inputVenda.value) || 0;
            produto.quantidadeVendida = quantidadeVendida;
            
            const receita = quantidadeVendida * produto.preco;
            totalVendas += receita;
        }
    });
    
    const lucroLiquido = totalVendas - evento.totalCustos;
    
    // Salvar informações de vendas localmente
    evento.vendas = {
        totalVendas: totalVendas,
        lucroLiquido: lucroLiquido,
        dataRegistro: new Date().toISOString()
    };
    
    salvarEventosStorage();
    
    // Enviar para a API do Google Sheets
    try {
        const response = await fetch(`/api/eventos/${evento.id}/vendas`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                totalVendas: totalVendas,
                lucroLiquido: lucroLiquido,
                dataRegistroVendas: evento.vendas.dataRegistro,
                produtos: evento.produtos
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Vendas salvas com sucesso no Google Sheets!');
        } else {
            alert('Vendas salvas localmente, mas houve um erro ao atualizar no Google Sheets: ' + result.message);
        }
    } catch (error) {
        console.error('Erro ao enviar para API:', error);
        alert('Vendas salvas localmente, mas não foi possível conectar ao Google Sheets.');
    }
    
    atualizarListaEventos();
}

// ========================================
// Relatório
// ========================================

function gerarRelatorio() {
    if (!eventoSelecionadoId) return;
    
    const evento = eventos.find(e => e.id === eventoSelecionadoId);
    if (!evento || !evento.vendas) {
        alert('Por favor, salve as vendas antes de gerar o relatório.');
        return;
    }
    
    const modal = document.getElementById('modal-relatorio');
    const conteudo = document.getElementById('relatorio-conteudo');
    
    const dataEvento = new Date(evento.dataCriacao).toLocaleDateString('pt-BR');
    
    let html = `
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="logo_thalu.jpg" alt="Doces Thalu" style="width: 100px; height: 100px; border-radius: 50%;">
            <h1 style="color: #8B4513; margin-top: 15px;">Doces Thalu</h1>
            <h2 style="color: #6D4C41;">Relatório de Evento</h2>
        </div>
        
        <div style="background-color: #FFF8F0; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #8B4513;">${evento.nome}</h3>
            <p><strong>Data:</strong> ${dataEvento}</p>
            <p><strong>Local:</strong> ${evento.enderecoEvento}</p>
            <p><strong>Distância:</strong> ${evento.distanciaKm} km</p>
        </div>
        
        <h3 style="color: #8B4513; margin-top: 25px;">💰 Custos Operacionais</h3>
        <table style="width: 100%; margin-bottom: 20px;">
            <tr>
                <td>Combustível</td>
                <td style="text-align: right;">R$ ${evento.custoCombustivel.toFixed(2)}</td>
            </tr>
            <tr>
                <td>Ajudantes (${evento.numAjudantes} × R$ ${evento.valorAjudante.toFixed(2)})</td>
                <td style="text-align: right;">R$ ${(evento.numAjudantes * evento.valorAjudante).toFixed(2)}</td>
            </tr>
            <tr>
                <td>Custos Extras</td>
                <td style="text-align: right;">R$ ${evento.custosExtras.toFixed(2)}</td>
            </tr>
            <tr style="font-weight: bold; background-color: #FFE4E1;">
                <td>Total de Custos</td>
                <td style="text-align: right;">R$ ${evento.totalCustos.toFixed(2)}</td>
            </tr>
        </table>
        
        <h3 style="color: #8B4513; margin-top: 25px;">📦 Vendas por Produto</h3>
        <table style="width: 100%; margin-bottom: 20px;">
            <thead style="background-color: #8B4513; color: white;">
                <tr>
                    <th style="padding: 10px; text-align: left;">Produto</th>
                    <th style="padding: 10px; text-align: center;">Preço</th>
                    <th style="padding: 10px; text-align: center;">Levada</th>
                    <th style="padding: 10px; text-align: center;">Vendida</th>
                    <th style="padding: 10px; text-align: center;">Sobras</th>
                    <th style="padding: 10px; text-align: right;">Receita</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    evento.produtos.forEach(produto => {
        if (produto.quantidadeLevada > 0) {
            const sobras = produto.quantidadeLevada - produto.quantidadeVendida;
            const receita = produto.quantidadeVendida * produto.preco;
            html += `
                <tr>
                    <td style="padding: 8px;">${produto.nome}</td>
                    <td style="padding: 8px; text-align: center;">R$ ${produto.preco.toFixed(2)}</td>
                    <td style="padding: 8px; text-align: center;">${produto.quantidadeLevada}</td>
                    <td style="padding: 8px; text-align: center;">${produto.quantidadeVendida}</td>
                    <td style="padding: 8px; text-align: center;">${sobras}</td>
                    <td style="padding: 8px; text-align: right;">R$ ${receita.toFixed(2)}</td>
                </tr>
            `;
        }
    });
    
    html += `
            </tbody>
        </table>
        
        <div style="background: linear-gradient(135deg, #4CAF50, #45a049); color: white; padding: 20px; border-radius: 8px; margin-top: 30px;">
            <h3 style="margin-bottom: 15px;">📊 Resumo Financeiro</h3>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span>Total de Vendas:</span>
                <strong style="font-size: 1.2rem;">R$ ${evento.vendas.totalVendas.toFixed(2)}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span>Total de Custos:</span>
                <strong style="font-size: 1.2rem;">R$ ${evento.totalCustos.toFixed(2)}</strong>
            </div>
            <hr style="border-color: rgba(255,255,255,0.3); margin: 15px 0;">
            <div style="display: flex; justify-content: space-between;">
                <span style="font-size: 1.3rem;">Lucro Líquido:</span>
                <strong style="font-size: 1.5rem;">R$ ${evento.vendas.lucroLiquido.toFixed(2)}</strong>
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 30px; color: #6D4C41; font-size: 0.9rem;">
            <p>Relatório gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
        </div>
    `;
    
    conteudo.innerHTML = html;
    modal.classList.add('active');
}

function fecharRelatorio() {
    document.getElementById('modal-relatorio').classList.remove('active');
}

function imprimirRelatorio() {
    window.print();
}

// ========================================
// Fechar modais ao clicar fora
// ========================================

window.onclick = function(event) {
    const modalRelatorio = document.getElementById('modal-relatorio');
    const modalEvento = document.getElementById('modal-evento');
    
    if (event.target === modalRelatorio) {
        fecharRelatorio();
    }
    
    if (event.target === modalEvento) {
        fecharDetalhesEvento();
    }
}

