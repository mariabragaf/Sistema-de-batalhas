class Personagem {
    nome;
    poderDeAtaque;
    #vida;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = 100;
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

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }
    mostrarForca() {
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possuí ${this.forcaFisica} de força física`
    }
}
class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }
    mostrarMagia() {
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possuí ${this.poderMagico} de poder mágico`
    }
}

const meuPersonagem = new Mago("Estelar", 1000, 350);
console.log(meuPersonagem.mostrarMagia());
console.log(meuPersonagem.receberDano(5));
console.log(meuPersonagem.exibirStatus());
