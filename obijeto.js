let usuario ={
    nome: "joao",
    email: "joao@gmail.com.",
    idade: 18,
    saudade: function() {
        return "ola, meu nome é "+this. nome
    }
};

for (let chave in usuario){
    console.log(chave, usuario[chave]);
}

let usuarioAtualizado = {
    ...usuario,
    idade: 19
};

console.log("original:",usuario);
console.log("atualizado:", usuarioAtualizado);
console.log(usuario.saudades());