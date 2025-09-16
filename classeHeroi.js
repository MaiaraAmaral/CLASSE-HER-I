class Heroi {
    constructor (name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
       }
        
       attackHero () {

            let attack;

            if (this.type === "Guerreiro") {
                attack = "espada"
            }
            else if (this.type === "Mago") {
                attack = "magia"
            }
            else if (this.type === "Ninja"){
                attack = "shuriken"
            }
            else if (this.type === "Monge") {
                attack = "artes marciais"
            }
           
            console.log (`O ${this.type} atacou usando ${attack}`)
       }
       
      }

     let newHero = new Heroi ("Cavaleiro da Lua", "15", "Guerreiro")
      
     newHero.attackHero ();
