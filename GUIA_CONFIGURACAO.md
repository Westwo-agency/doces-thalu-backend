# Guia Passo a Passo - Configuração do Doces Thalu

Este guia irá ajudá-lo a configurar o sistema Doces Thalu com integração ao Google Sheets.

## Parte 1: Configuração do Google Cloud e Google Sheets

### Passo 1: Criar Projeto no Google Cloud Console

1. Acesse: https://console.cloud.google.com/
2. No topo da página, clique em **Selecionar projeto** (ou no nome do projeto atual)
3. Clique em **NOVO PROJETO**
4. Preencha:
   - **Nome do projeto**: `Doces Thalu`
   - **Organização**: Deixe como está
5. Clique em **CRIAR**
6. Aguarde a criação do projeto (alguns segundos)

### Passo 2: Ativar a Google Sheets API

1. Com o projeto selecionado, no menu lateral esquerdo, clique em **APIs e Serviços**
2. Clique em **Biblioteca**
3. Na barra de pesquisa, digite: `Google Sheets API`
4. Clique no resultado **Google Sheets API**
5. Clique no botão **ATIVAR**
6. Aguarde a ativação (alguns segundos)

### Passo 3: Criar Conta de Serviço (Service Account)

1. No menu lateral, clique em **APIs e Serviços** > **Credenciais**
2. No topo, clique em **+ CRIAR CREDENCIAIS**
3. Selecione **Conta de serviço**
4. Preencha os dados:
   - **Nome da conta de serviço**: `doces-thalu-service`
   - **ID da conta de serviço**: (será preenchido automaticamente)
   - **Descrição**: `Conta de serviço para integração com Google Sheets`
5. Clique em **CRIAR E CONTINUAR**
6. Em **Conceder acesso a esta conta de serviço ao projeto** (opcional), clique em **CONTINUAR**
7. Em **Conceder acesso de usuários a esta conta de serviço** (opcional), clique em **CONCLUIR**

### Passo 4: Baixar o Arquivo de Credenciais JSON

1. Na página **Credenciais**, você verá a lista de **Contas de serviço**
2. Clique no e-mail da conta de serviço que você acabou de criar (algo como `doces-thalu-service@...`)
3. Vá na aba **CHAVES** (no topo)
4. Clique em **ADICIONAR CHAVE** > **Criar nova chave**
5. Selecione o tipo **JSON**
6. Clique em **CRIAR**
7. Um arquivo JSON será baixado automaticamente para seu computador
8. **IMPORTANTE**: Guarde este arquivo em local seguro! Ele contém credenciais sensíveis.

### Passo 5: Criar a Planilha no Google Sheets

1. Acesse: https://sheets.google.com/
2. Clique em **Em branco** (+ no canto superior esquerdo) para criar uma nova planilha
3. Dê um nome à planilha: `Doces Thalu - Eventos`
4. Na barra de endereços do navegador, copie o **ID da planilha**:
   ```
   https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t/edit
                                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                          Este é o ID da planilha - copie esta parte
   ```
5. **Salve este ID** em um bloco de notas, você vai precisar dele!

### Passo 6: Compartilhar a Planilha com a Conta de Serviço

1. Abra o arquivo JSON que você baixou no Passo 4 com um editor de texto
2. Procure pelo campo `"client_email"` e copie o valor (será algo como `doces-thalu-service@projeto-123456.iam.gserviceaccount.com`)
3. Volte para a planilha do Google Sheets
4. Clique no botão **Compartilhar** (canto superior direito)
5. No campo **Adicionar pessoas e grupos**, cole o e-mail da conta de serviço (`client_email`)
6. Certifique-se de que a permissão está como **Editor**
7. **DESMARQUE** a opção "Notificar pessoas" (não é necessário)
8. Clique em **Compartilhar**

✅ **Parabéns!** A configuração do Google Cloud e Google Sheets está completa!

---

## Parte 2: Configuração do Aplicativo

### Passo 7: Preparar o Arquivo de Credenciais

1. Renomeie o arquivo JSON baixado para: `credentials.json`
2. Mova/copie este arquivo para a pasta `src/` do projeto:
   ```
   doces_thalu_backend/
   └── src/
       └── credentials.json  ← Coloque o arquivo aqui
   ```

### Passo 8: Configurar o ID da Planilha

1. Abra o arquivo `src/config.py` com um editor de texto
2. Localize a linha:
   ```python
   SPREADSHEET_ID = os.environ.get('SPREADSHEET_ID', '')
   ```
3. Substitua por:
   ```python
   SPREADSHEET_ID = os.environ.get('SPREADSHEET_ID', 'SEU_ID_DA_PLANILHA_AQUI')
   ```
   **Substitua `SEU_ID_DA_PLANILHA_AQUI` pelo ID que você copiou no Passo 5**

4. Exemplo final:
   ```python
   SPREADSHEET_ID = os.environ.get('SPREADSHEET_ID', '1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t')
   ```

5. Salve o arquivo

---

## Parte 3: Executar o Aplicativo Localmente (Teste)

### Passo 9: Ativar o Ambiente Virtual

**No Linux/Mac:**
```bash
cd doces_thalu_backend
source venv/bin/activate
```

**No Windows:**
```cmd
cd doces_thalu_backend
venv\Scripts\activate
```

Você verá `(venv)` no início da linha do terminal.

### Passo 10: Instalar Dependências (se necessário)

```bash
pip install -r requirements.txt
```

### Passo 11: Executar o Servidor

```bash
python src/main.py
```

Você verá algo como:
```
✓ Conectado ao Google Sheets: Doces Thalu - Eventos
 * Running on http://0.0.0.0:5000
```

### Passo 12: Acessar o Aplicativo

1. Abra seu navegador
2. Acesse: `http://localhost:5000`
3. Você verá a interface do Doces Thalu!

### Passo 13: Testar o Sistema

1. Clique na aba **Novo Evento**
2. Preencha os dados de um evento de teste
3. Adicione quantidades de produtos
4. Clique em **Salvar Evento**
5. Se tudo estiver correto, você verá a mensagem: "Evento salvo com sucesso no Google Sheets!"
6. **Verifique sua planilha no Google Sheets** - os dados devem aparecer lá!

---

## Parte 4: Solução de Problemas

### Erro: "Arquivo de credenciais não encontrado"

**Solução:**
- Verifique se o arquivo `credentials.json` está na pasta `src/`
- Verifique se o nome do arquivo está correto (sem espaços ou caracteres especiais)

### Erro: "SPREADSHEET_ID não configurado"

**Solução:**
- Abra `src/config.py` e verifique se você colocou o ID correto da planilha
- Certifique-se de que o ID está entre aspas

### Erro: "Insufficient Permission" ou "Permission denied"

**Solução:**
- Verifique se você compartilhou a planilha com o `client_email` da conta de serviço
- Certifique-se de que a permissão é **Editor**, não apenas **Visualizador**

### Erro: "API has not been used in project"

**Solução:**
- Volte ao Google Cloud Console
- Verifique se a Google Sheets API está ativada para o projeto correto
- Aguarde alguns minutos após ativar a API

### O evento é salvo localmente, mas não no Google Sheets

**Solução:**
- Abra o console do navegador (F12) e veja se há erros
- Verifique se o servidor Flask está rodando
- Teste o endpoint: `http://localhost:5000/api/health`
- Verifique os logs do terminal onde o Flask está rodando

---

## Parte 5: Próximos Passos

### Após o Teste Local

Se tudo funcionou corretamente no teste local, você pode:

1. **Implantar o aplicativo** em um servidor de produção
2. **Configurar variáveis de ambiente** para maior segurança
3. **Fazer backup** do arquivo `credentials.json` em local seguro

### Segurança

⚠️ **IMPORTANTE:**
- **NUNCA** compartilhe o arquivo `credentials.json` publicamente
- **NUNCA** commite este arquivo no Git/GitHub
- O arquivo `.gitignore` já está configurado para ignorar `credentials.json`

---

## Resumo dos Arquivos Importantes

| Arquivo | Localização | Descrição |
|---------|-------------|-----------|
| `credentials.json` | `src/` | Credenciais do Google (NÃO COMMITAR!) |
| `config.py` | `src/` | Configurações (ID da planilha) |
| `main.py` | `src/` | Arquivo principal do Flask |
| `sheets_service.py` | `src/services/` | Integração com Google Sheets |
| `eventos.py` | `src/routes/` | Rotas da API |
| `index.html` | `src/static/` | Interface do usuário |
| `script.js` | `src/static/` | Lógica do frontend |
| `README.md` | raiz | Documentação completa |

---

## Contatos e Suporte

Se você encontrar algum problema que não conseguiu resolver com este guia:

1. Verifique os logs do servidor Flask
2. Verifique o console do navegador (F12)
3. Releia os passos para garantir que não pulou nenhum
4. Verifique se todas as permissões estão corretas

**Boa sorte! 🍫✨**

