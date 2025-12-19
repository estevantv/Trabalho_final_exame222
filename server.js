import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import path from "path";

const __dirname = path.resolve();
const PORT = 3000;
const host = "0.0.0.0";

let listainteressado = [];
let Listapet = [];
let listaadotado = [];

const server = express();
server.use(express.static(__dirname));

server.use(express.static(path.join(__dirname, "css")));

server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());
server.use(session({
    secret: "Senhatest",
    resave: true,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 15 }
}));



server.get("/login", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="utf-8">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
</head>
<body style="display: flex;justify-content: center;align-items: center;height: 100vh;margin: 0;background-color: #8d8e8f;">
    <div class="container w-25" style="background-color: rgb(199, 199, 199); border-radius: 15px;box-shadow: 0 5px 15px rgba(27, 25, 31, 0.3); border: solid 3px black;">
        <form action='/login' method='POST' class="row g-3 needs-validation" novalidate>
            <fieldset class="border p-2">
                <legend class="mb-3">Login do administrador</legend>
                <div class="col-md-12">
                    <label for="nome" class="form-label">Nome de Usuário:</label>
                    <input type="text" class="form-control" id="nome" name="nome" required>
                </div>
                <div class="col-md-12">
                    <label for="senha" class="form-label">Senha</label>
                    <input type="password" class="form-control" id="senha" name="senha" required>
                </div>
                <div class="col-12 mt-2">
                    <button class="btn btn-primary" type="submit">Login</button>
                </div>
            </fieldset>
        </form>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM"
        crossorigin="anonymous"></script>
</body>
</html>`);
});

server.post("/login", (req, res) => {
    const { nome, senha } = req.body;

    if (nome === "admin" && senha === "senha") {
        req.session.dadosLogin = {
            nome: "Administrador",
            logado: true
        };
        res.cookie("lastAccess", new Date().toLocaleString(), { maxAge: 1000*60*60*24 });
        res.redirect("/");
    } 
    else {
        res.send(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="utf-8">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body style="display: flex;justify-content: center;align-items: center;height: 100vh;margin: 0;background-color: #8d8e8f;">
    <div class="container w-25" style="background-color: rgb(199, 199, 199); border-radius: 15px; box-shadow: 0 5px 15px rgba(27, 25, 31, 0.3); border: solid 3px black;">
        <form action='/login' method='POST' class="row g-3 needs-validation" novalidate>
            <fieldset class="border p-2">
                <legend class="mb-3">Login do administrador</legend>

                <div class="col-md-12">
                    <label for="nome" class="form-label">Nome de Usuário:</label>
                    <input type="text" class="form-control" id="nome" name="nome" required>
                </div>

                <div class="col-md-12">
                    <label for="senha" class="form-label">Senha</label>
                    <input type="password" class="form-control" id="senha" name="senha" required>
                </div>

                <div class="col-12 mt-2">
                    <button class="btn btn-primary" type="submit">Login</button>
                </div>
            </fieldset>
        </form>
    </div>
</body>
</html>`);
    }
});
server.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

function verificarUsuarioLogado(req, res, proximo) {
    if (req.session.dadosLogin?.logado) {
        return proximo();
    } else {
        return res.redirect("/login");
    }
}



//menu
server.get("/",verificarUsuarioLogado, (req, res) => {
    
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" 
      rel="stylesheet">
    <link rel="stylesheet" href="css/css_menu.css">
</head>
<body>
    <div class="top"><h1>Escolha uma opção</h1><br><br><br><br>
     <p class="last-access">Último acesso: <span id="lastAccess"></span></p>
    </div>
 <div class="buttons text-center mt-5">
        <a href="/Cadastro_interessado" type="button" class="btn btn-outline-primary mx-3">Cadastro da pessoa</a>
<a href="/Cadastro_pet" class="btn btn-pink mx-3"> Cadastro do pet</a>
    </div>
    <br><br>
    <div class="text-center mt-4">
    <a href="/adotar" class="btn btncustom btn-lg">
        Adotar!
    </a>
</div>
    <br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
    <div style="padding-left: 48%">
    <a href="/logout" class="btn btn-outline-danger"">Logout</button></div>

    <script>
    const lastAccess = document.cookie.split('; ').find(row => row.startsWith('lastAccess='))?.split('=')[1];
    if (lastAccess) {
        document.getElementById('lastAccess').textContent = lastAccess;
    }
</script>
</body>
</html>`);
});


server.get("/Cadastro_interessado", (req, res) => {
    res.send(`
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <br>
    <br>
    <br>
    <h1>Cadastro do usuário</h1>
<div class="login-box">
    <form action="/Cadastro_interessado" method="POST" novalidate>
<br><br><br>
        <label for="nomein" class="form-label">Seu nome:</label>
        <br><br>
        <input type="text" class="form-control" id="nomein" name="nomein" required>
        <br><br>
        <br><br>

        <label for="email" class="form-label mt-3">Seu e-mail:</label>
        <br><br>
        <input type="text" class="form-control" id="email" name="email" required>
                <br><br>
        <br><br>

        <label for="ctt" class="form-label mt-3">Telefone de Contato:</label>
        <br><br>
        <input type="text" class="form-control" id="ctt" name="ctt" required>
        <br><br><br><br><br>
        <button type="submit" class="submit-btn">Enviar</button>
    </form>
</div>
    
</body style>
</html>
    `);
});


server.post("/Cadastro_interessado", verificarUsuarioLogado, (req, res) => {
    const nome = req.body.nomein;
    const email = req.body.email;
    const ctt = req.body.ctt;

    const interessado = { nome, email, ctt };

    if(nome && email && ctt){
        console.log("Dados recebidos:", req.body);
        listainteressado.push(interessado);
        return res.redirect("/listainteressado");
    } else {
        let conteudo = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <br>
    <br>
    <br>
    <h1>Cadastro do usuário</h1>
<div class="login-box">
    <form action="/login" method="POST" novalidate>
<br><br><br>
        <label for="nomein" class="form-label">Seu nome:</label>
        <br><br>
        <input type="text" class="form-control" id="nomein" name="nomein" required value="${nome || ''}">`;

        if(!nome){
            conteudo += `<div><p class="text-danger">Informe o nome da equipe!</p></div>`;
        }

        conteudo += `        <br><br>
        <br><br>

        <label for="email" class="form-label mt-3">Seu e-mail:</label>
        <br><br>
        <input type="text" class="form-control" id="email" name="email" required value="${email || ''}">`;

        if(!email){
            conteudo += `<div><p class="text-danger">Informe o e-mail!</p></div>`;
        }

        conteudo += `<br><br>
        <br><br><label for="ctt" class="form-label mt-3">Telefone de Contato:</label>
        <BR><br><input type="text" class="form-control" id="ctt" name="ctt" required value="${ctt || ''}">`;

        if(!ctt){
            conteudo += `<div><p class="text-danger">Informe o telefone de contato!</p></div>`;
        }

        conteudo += `        <BR><br><BR><br><br>
        <button type="submit" class="submit-btn">Enviar</button>
    </form>
</div>
    
</body style>
</html>`;

        res.send(conteudo);
    }
});

//cadastro pet
server.get("/Cadastro_pet", (req, res) => {
    let conteudo=`
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro</title>
    <link rel="stylesheet" href="css/style2.css">
</head>
<body>
    <br>
    <br>
    <br>
    <h1>Cadastro do pet</h1>
<div class="login-box">
    <form action="/Cadastro_pet" method="POST" novalidate>
<br><br><br>
        <label for="nomepet" class="form-label">Nome:</label>
        <br><br>
        <input type="text" class="form-control" id="nomepet" name="nomepet" required>
        <br><br>
        <br><br>

        <label for="raca" class="form-label mt-3">Raça:</label>
        <BR><br>
        <input type="text" class="form-control" id="raca" name="raca" required>
                <br><br>
        <br><br>

        <label for="idade" class="form-label mt-3">Idade (em anos):</label>
        <BR><br>
        <input type="text" class="form-control" id="idade" name="idade" required>
        <BR><br><BR><br><br>
        <button type="submit" class="submit-btn">Enviar</button>
    </form>
</div>
    
</body style>
</html>`;
res.send(conteudo);
    
});

server.post("/Cadastro_pet", verificarUsuarioLogado, (req, res) => {
    const nome = req.body.nomepet;
    const raca = req.body.raca;
    const idade = req.body.idade;

    const petinfo = { nome, raca, idade };

    if(nome && raca && idade){
        console.log("Dados recebidos:", req.body);
        listapet.push(petinfo);
        return res.redirect("/listapet");
    } else {
        let conteudo = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro</title>
    <link rel="stylesheet" href="css/style2.css">
</head>
<body>
    <br>
    <br>
    <br>
    <h1>Cadastro do pet</h1>
<div class="login-box">
    <form action="/Cadastro_pet" method="POST" novalidate>
<br><br><br>
        <label for="nomepet" class="form-label">Nome:</label>
        <br><br>
        <input type="text" class="form-control" id="nomepet" name="nomepet" required value="${nome || ''}">`;

        if(!nome){
            conteudo += `<div><p class="text-danger">Informe o nome do pet!</p></div>`;
        }

        conteudo += `<br><br>
        <br><br>

        <label for="raca" class="form-label mt-3">Raça:</label>
        <BR><br>
        <input type="text" class="form-control" id="raca" name="raca" required value="${raca || ''}">`;

        if(!raca){
            conteudo += `<div><p class="text-danger">Informe a raca do animal!</p></div>`;
        }

        conteudo += `<br><br><br><br>
        <label for="idade" class="form-label mt-3">Idade (em anos):</label>
        <BR><br>
        <input type="text" class="form-control" id="idade" name="idade" required value="${idade || ''}">`;

        if(!idade){
            conteudo += `<div><p class="text-danger">Informe a idade do animal!</p></div>`;
        }

        conteudo += `<BR><br><BR><br><br>
        <button type="submit" class="submit-btn">Enviar</button>
    </form>
</div>
    
</body style>
</html>`;

        res.send(conteudo);
    }
});

//adotar

server.get("/adotar", verificarUsuarioLogado, (req, res) => {

    const interessadosOptions = listainteressado.map(u => `<option value="${u.nome}">${u.nome}</option>`).join("");
    const petsOptions = listapet.map(p => `<option value="${p.nome}">${p.nome} (${p.raca})</option>`).join("");

    let conteudo = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Registrar desejo de adoção</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="css/outrostyle.css">
    </head>
    <body>
        <h1 style="text-align: center;">Registrar desejo de adoção</h1>
        <div class="login-box">
            <form action="/adotar" method="POST" novalidate>
                <br><br><br>
                <div class="row">
                    <div class="centrali">
                        <label>Adotante:</label>
                        <br>
                        <select name="nome" class="form-select">
                            ${interessadosOptions}
                        </select>
                    </div>
                    <div class="centrali">
                        <label>Pet:</label>
                        <br>
                        <select name="pet" class="form-select">
                            ${petsOptions}
                        </select>
                    </div>
                </div>
                <div class="btn-center">
                    <br><br>
                    <button type="submit" class="btn btn-custom d-block mx-auto">Enviar</button>
                </div>
            </form>
        </div>
    </body>
    </html>`;

    res.send(conteudo);
});

server.post("/adotar", verificarUsuarioLogado, (req, res) => {
    const interessado = req.body.nome;
    const pet = req.body.pet;          

    if (interessado && pet) {
        listaadotado.push({ 
    interessado, 
    pet, 
    data: new Date().toLocaleString()
}); 
        return res.redirect("/listaadotado");
    } else {
        res.send("Selecione todos os elementos para enviar."); 
    }
});



// Listar interessados
server.get("/listainteressado", (req, res) => {
   
    let conteudo=`<!DOCTYPE html>
        <html>
            <head>
                <meta charset="UTF-8">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
                <title>Lista de usuários no Sistema</title>
            </head>
            <body>
                <div class="container">
                    <h1 class="text-center border m-3 p-3 bg-light">Lista de Usuários</h1>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Contato</th>
                            </tr>
                        </thead>
                        <tbody>`;
                        for(let i=0;i<listainteressado.length;i++){

conteudo +=`
<tr>
<td>${listainteressado[i].nome}</td>
<td>${listainteressado[i].email}</td>
<td>${listainteressado[i].ctt}</td>
</tr>
`;
}
conteudo+=`</tbody>
                    </table>
                    <a class="btn btn-secondary" href="/cadastrointeressado">Voltar</a>
                </div>
            </body>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM" crossorigin="anonymous"></script>
        </html>`; res.send(conteudo);});

// Listar  pets
server.get("/listapet", (req, res) => {
   
    let conteudo=`<!DOCTYPE html>
        <html>
            <head>
                <meta charset="UTF-8">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
                <title>Lista de pets no Sistema</title>
            </head>
            <body>
                <div class="container">
                    <h1 class="text-center border m-3 p-3 bg-light">Lista de pets</h1>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Raça</th>
                                <th>Idade</th>
                            </tr>
                        </thead>
                        <tbody>`
                        for(let i=0;i<listapet.length;i++){

conteudo +=`
<tr>
<td>${listapet[i].nome}</td>
<td>${listapet[i].raca}</td>
<td>${listapet[i].idade}</td>
</tr>
`;
}
conteudo+=` </tbody>
                    </table>
                    <a class="btn btn-secondary" href="/Cadastro_pet">Voltar</a>
                </div>
            </body>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM" crossorigin="anonymous"></script>
        </html>
`;res.send(conteudo);});

//lista adotados

server.get("/listaadotado", (req, res) => {
   
    let conteudo=`<!DOCTYPE html>
        <html>
            <head>
                <meta charset="UTF-8">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
                <title>Lista de adoções no Sistema</title>
            </head>
            <body>
                <div class="container">
                    <h1 class="text-center border m-3 p-3 bg-light">Lista de adoções</h1>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Pessoa interessada</th>
                                <th>Pet adotado</th>
                                <th>Data</th>
                            </tr>
                        </thead>
                        <tbody>`
                        for(let i=0;i<listaadotado.length;i++){

conteudo +=`
<tr>
<td>${listaadotado[i].interessado}</td>
<td>${listaadotado[i].pet}</td>
<td>${listaadotado[i].data}</td>
</tr>
`;
}
conteudo+=` </tbody>
                    </table>
                    <a class="btn btn-secondary" href="/adotar">Voltar</a>
                </div>
            </body>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM" crossorigin="anonymous"></script>
        </html>
`;res.send(conteudo);});




// Start server
server.listen(PORT, host, () => {
    console.log(`Servidor funcionando na URL: http://${host}:${PORT}`);
});
