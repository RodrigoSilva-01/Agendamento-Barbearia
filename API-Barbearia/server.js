const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const usuarios = {
    barbeiro: 
    { email: "barbeiro@barbearia.com",
     senha: "123456" 
    }
};

app.post("/api/loginBarbeiro", (req, res) => {
    const { email, senha } = req.body;

    if (email === usuarios.barbeiro.email && senha === usuarios.barbeiro.senha) {
        res.json({ success: true });
        console.log("Login bem-sucedido para o barbeiro:", email);
    } else {
        res.json({ success: false });
        console.log("Falha no login para o barbeiro:", email);
    }
});



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});


