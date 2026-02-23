class Personagem {
    nome;
    poderDeAtaque;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
    }

    receberDano(valor) {
        return `O personagem${this.nome} recebeu ${valor} de dano!`;
    }
}


const meuPersonagem = new Personagem("Moon light 🌕", 100);

console.log(meuPersonagem);
console.log(meuPersonagem.receberDano(90));
