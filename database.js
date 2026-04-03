const sqlite3 = require('sqlite3')
const { open } = require('sqlite')

const criarBanco = async () => {

    const db = await open({
      filename: './database.db',
      driver: sqlite3.Database
    })


    // CRIAÇÃO DA TABELA DE USUÁRIOS
    await db.exec(`
        
        CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        email TEXT,
        senha TEXT
        )
        `)


        console.log('Banco de dados criado com sucesso!')


        // CRIAÇÃO DE TABELA DOS IDOSOS
        await db.exec(`
            CREATE TABLE IF NOT EXISTS idosos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            idade INTEGER,
            genero TEXT,
            necessidades_especiais TEXT,
            informacoes_adicionais TEXT
            )
            `)

       

            // CONSULTA E BUSCA DE TODOS OS IDOSOS
            const idosos = await db.all('SELECT * FROM idosos')
            console.log('Idosos cadastrados:')
            console.table(idosos)

            // CONSULTA E BUSCA DE UM USUÁRIO PELO EMAIL
            const usuario = await db.get('SELECT * FROM usuarios WHERE email = ?', ['admin@example.com'])
            console.log('Usuário Encontrado:')
            console.table(usuario)

            const checagemUsuarios = await db.get('SELECT COUNT(*) AS total FROM usuarios')
            const checagemIdosos = await db.get('SELECT COUNT(*) AS total FROM idosos')
            
        


        //IF E ELSE PARA VER SE EXISTE DADOS NA TABELA DE USUÁRIOS, CASO EXISTA ELE INSERE OS DADOS, CASO CONTRÁRIO ELE APENAS MOSTRA O TOTAL DE USUÁRIOS CADASTRADOS
        if(checagemUsuarios.total === 0 ){
        //INSERÇÃO DOS DADOS DOS USUÁRIOS
        await db.exec(`
            INSERT INTO usuarios (nome, email, senha)
            VALUES ('Admin', 'admin@example.com', '123456')
            `)

                console.log('Dados  de usuários inseridos com sucesso!')
            } else {
                console.log(`Banco preenchido com sucesso! Total de usuários: ${checagemUsuarios.total}`)
            }

            //IF E ELSE PARA VER SE EXISTE DADOS NA TABELA DE IDOSOS, CASO EXISTA ELE INSERE OS DADOS, CASO CONTRÁRIO ELE APENAS MOSTRA O TOTAL DE IDOSOS CADASTRADOS
        if(checagemIdosos.total === 0 ){
                // INSERÇÃO DE DADOS DOS IDOSOS
        await db.exec(`
            INSERT INTO idosos (nome, idade, genero, necessidades_especiais, informacoes_adicionais)
            VALUES
            ('Maria', 80, 'Feminino', 'Diabetes', 'Necessita de cuidados diários'),
            ('João', 75, 'Masculino', 'Hipertensão', 'Necessita de acompanhamento médico regular'),
            ('Ana', 85, 'Feminino', 'Demência', 'Necessita de supervisão constante'),
            ('Carlos', 78, 'Masculino', 'Artrite', 'Necessita de ajuda para mobilidade')
            `)

                console.log('Dados de idosos inseridos com sucesso!')

            } else {
                console.log(`Banco preenchido com sucesso! Total de Idosos: ${checagemIdosos.total}`)
            }

           
            

            // ATUALIZAÇÃO DE DADOS DE UM USUÁRIO E DE UM IDOSO
            await db.run('UPDATE usuarios SET senha = 987654 WHERE id = 4')
            await db.run('UPDATE idosos SET necessidades_especiais = ? WHERE nome = ?')

            // DELEÇÃO DE DADOS DE UM USUÁRIO E DE UM IDOSO
           //await db.run('DELETE FROM usuarios WHERE id = 3')
            //await db.run('DELETE FROM idosos WHERE nome = Carlos')
        
}

criarBanco()