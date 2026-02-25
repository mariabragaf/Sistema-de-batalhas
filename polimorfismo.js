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
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possuí ${this.forcaFisica} de força física`;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;
        console.log(`🗡️ ${this.nome} desferiu um golpe de espada!`);
        return alvo.receberDano(dano);
    }

}
class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }
    mostrarMagia() {
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possuí ${this.poderMagico} de poder mágico`;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + (this.poderMagico * 2);
        console.log(`✨ ${this.nome} lançou uma magia poderosa!`);
        return alvo.receberDano(dano);
    }
}

const meuMago = new Mago("Ravena 🔮", 1000, 350);
const meuGuerreiro = new Guerreiro("Estelar 💫", 2000, 250);

console.log(meuMago.mostrarMagia());
console.log(meuGuerreiro.mostrarForca());

console.log("---------------------");

console.log(meuMago.atacar(meuGuerreiro));
console.log(meuGuerreiro.exibirStatus());