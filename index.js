class Hero {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo; 
  }

  atacar() {
    let ataque;

    switch (this.tipo.toLowerCase()) {
      case "guerreiro":
        ataque = "usou espada";
        break;
      case "mago":
        ataque = "lançou magia";
        break;
      case "monge":
        ataque = "usou artes marciais";
        break;
      case "ninja":
        ataque = "atacou com shuriken";
        break;
      default:
        ataque = "atacou de forma genérica";
    }

    console.log(`O ${this.tipo} ${this.nome}, de ${this.idade} anos, ${ataque}!`);
  }
}


const heroi1 = new Hero("Felipao", 30, "monge");
const heroi2 = new Hero("DoSan", 18, "ninja");

heroi1.atacar(); 
heroi2.atacar(); 
