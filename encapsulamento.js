class Personagem {
    nome;
    poderDeAtaque;
    #vida;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = 0;
    }

    receberDano(valor) {
        this.#vida -= valor;

        if (this.#vida < 0) {
            this.#vida = 0;
        }

        return `O personagem ${this.nome} recebeu ${valor} de dano!`;
    }

    exibirStatus() {
        if (this.#vida > 0) {
            return `${this.nome} está vivo com ${this.#vida} de HP ❤️`;
        } else {
            return `${this.nome} foi derrotado ☠️`;
        }
    }
}

const meuPersonagem = new Personagem('Moon light 🌕', 100);
console.log(meuPersonagem);
console.log(meuPersonagem.exibirStatus());
