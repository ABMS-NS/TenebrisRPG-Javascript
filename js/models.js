// Classe de cálculos auxiliares
class Calculos {

    static almaBase(lvl) {
        if (lvl <= 5) return 25;
        if (lvl <= 10) return 45;
        if (lvl <= 25) return 50;
        if (lvl <= 35) return 75;
        if (lvl <= 45) return 100;
        if (lvl < 50) return 125;
        return 150;
    }

    static vigorpor2(vigor) {
        return vigor < 2 ? 1 : vigor / 2;
    }

    static vigormenos2(vigor) {
        return vigor <= 2 ? 1 : vigor - 2;
    }

    static vigormenos1(vigor) {
        return vigor <= 1 ? 1 : vigor - 1;
    }

    static arredondar(valor) {
        return Math.round(valor);
    }
}

// Classe de verificações
class Check {
    // Classes
    static desafiante(classe) { return classe === "Desafiante"; }
    static bastiao(classe) { return classe === "Bastião"; }
    static equilibrista(classe) { return classe === "Equilibrista"; }
    static socorrista(classe) { return classe === "Socorrista"; }
    static atirador(classe) { return classe === "Atirador"; }
    static amaldiçoado(classe) { return classe === "Amaldiçoado"; }

    // Origens
    static manipulador(origem) { return origem === "Manipulador de alma"; }
    static retornado(origem) { return origem === "Retornado"; }
    static espirituoso(origem) { return origem === "Espirituoso"; }
    static artistaAstral(origem) { return origem === "Artista Astral"; }

    // Buffs
    static artistaBuff(buffOrigem) { return buffOrigem === "Artista Astral"; }
    static subArtistaEspirito(suborigem) {
        return suborigem === "Artista Astral" || suborigem === "Espirituoso";
    }

    // Subclasses
    static algoz(subclasse) { return subclasse === "Algoz"; }
    static berserk(subclasse) { return subclasse === "Berserk"; }
    static duelista(subclasse) { return subclasse === "Duelista"; }
    static inabalavel(subclasse) { return subclasse === "Inabalável"; }
    static etereo(subclasse) { return subclasse === "Etéreo"; }
    static artesao(subclasse) { return subclasse === "Artesão"; }
    static xama(subclasse) { return subclasse === "Xamã"; }
}

/*----------------- Modelagem do personagem para o RPG Tenebris Timberlin -----------------*/
class PlayerTimberlin {
    constructor(nome, classe, subclasse, origem, suborigem, buffOrigem, raca, lvl, vigor, firmeza, alma, espiritualidade, medicina, bonusVida, bonusEstamina, bonusAlma, bonusEspirito) {
        // ID
        this.id = 0;
        
        // Infos do personagem
        this.nome = nome;
        
        // Infos sistemáticas
        this.classe = classe;
        this.subclasse = subclasse;
        this.origem = origem;
        this.suborigem = suborigem;
        this.buffOrigem = buffOrigem;
        this.raca = raca;
        this.lvl = lvl;
        
        // Atributos
        this.forca = 0;
        this.vigor = vigor;
        this.firmeza = firmeza;
        this.tecnica = 0;
        this.destreza = 0;
        this.inteligencia = 0;
        this.alma = alma;
        this.espiritualidade = espiritualidade;
        this.medicina = medicina;
        
        // Bônus
        this.bonusVida = bonusVida || 0;
        this.bonusEstamina = bonusEstamina || 0;
        this.bonusAlma = bonusAlma || 0;
        this.bonusEspirito = bonusEspirito || 0;
        
        // Status (calculados)
        this.hp = this.calculateHP();
        this.stamina = this.calculateStamina();
        this.pontos_alma = this.calculateAlma();
        this.sanidade = 0;
        this.espirito = this.calculateEspirito();
    }

    calculateHP() {
        let base = 6, tax = 3;

        if (this.classe === "Volatil") {
            base = 7;
            tax = 3.5;
        }
        if (this.classe === "Atirador" || this.classe === "Amaldiçoado") {
            base = 5; 
            tax = 5;
        }
        if (this.classe === "Etereo" || this.classe === "Atirador de Elite") {
            base = 5;
            tax = 6.5;
        }
        if (this.classe === "Desafiante") {
            base = 7;
            tax = 7;
        }
        if (this.classe === "Berserker") {
            base = 7;
            tax = 8;
        }
        if (this.classe === "Guardiao") {
            base = 8;
            tax = 9;
        }
        if (this.classe === "Inabalavel") {
            base = 8;
            tax = 10;
        }

    return (base + (tax * this.ep)) * (1 + (0.12 * this.vigor)) + this.bonusVida;
    }

    calculateStamina() {
        const vigorFirmeza = this.vigor + this.firmeza;

        if (Check.desafiante(this.classe)) {
            if (Check.duelista(this.subclasse)) {
                return 30 + (((this.vigor * 2) + this.firmeza) * 3) + this.bonusEstamina;
            }
            return Calculos.arredondar(25 + (vigorFirmeza * 3) + 9 + this.bonusEstamina);
        }

        if (Check.bastiao(this.classe)) {
            return 20 + (vigorFirmeza * 2) + this.bonusEstamina;
        }

        if (Check.equilibrista(this.classe)) {
            const calc = (Calculos.vigormenos1(this.vigor) + this.firmeza) * 2;
            if (Check.artesao(this.subclasse)) {
                return 50 + calc + this.bonusEstamina;
            }
            return 20 + calc + this.bonusEstamina;
        }

        if (Check.socorrista(this.classe)) {
            return 20 + ((Calculos.vigormenos1(this.vigor) + this.firmeza) * 2) + (this.medicina * 2);
        }

        if (Check.atirador(this.classe)) {
            return 25 + (vigorFirmeza * 2) + (this.vigor * 2) + 1;
        }

        if (Check.amaldiçoado(this.classe)) {
            return 20 + (vigorFirmeza * 2) + this.bonusEstamina;
        }

        return 20 + (vigorFirmeza * 2) + this.bonusEstamina;
    }

    calculateAlma() {
        const base = 25 + Calculos.almaBase(this.lvl) + (this.alma * 3) + this.bonusAlma;
        
        if (Check.manipulador(this.origem)) {
            return base + (this.alma * 5);
        }
        if (Check.retornado(this.origem)) {
            return base + (this.alma * 4);
        }
        return base;
    }

    calculateEspirito() {
        let mult = [1, 2, 3, 4, 5, 6, 7];

        // Se for artista ou espirituoso aumenta +1 em todos
        if (Check.artistaAstral(this.origem) || Check.espirituoso(this.origem)) {
            mult = mult.map(v => v + 1);

            // Se tiver buff de artista astral, soma +1 novamente
            if (Check.artistaBuff(this.buffOrigem)) {
                mult = mult.map(v => v + 1);
            }
        }

        // Se tiver suborigem de artista ou espirituoso, soma +0.5
        if (Check.subArtistaEspirito(this.suborigem)) {
            mult = mult.map(v => v + 0.5);
        }

        const [, , c3, c4, c5] = mult;

        if (Check.desafiante(this.classe)) {
            return Calculos.arredondar((this.lvl * c3) + 5 + (this.alma * c3) + this.espiritualidade + this.bonusEspirito);
        }

        if (Check.bastiao(this.classe)) {
            return Calculos.arredondar((this.lvl * c3) + 5 + (this.alma * c3) + this.espiritualidade + this.bonusEspirito);
        }

        if (Check.equilibrista(this.classe)) {
            return Calculos.arredondar((this.lvl * c4) + 7 + (this.alma * c4) + (this.espiritualidade * c3) + this.bonusEspirito);
        }

        if (Check.socorrista(this.classe)) {
            return Calculos.arredondar((this.lvl * c3) + 5 + (this.alma * c3) + this.espiritualidade + this.bonusEspirito);
        }

        if (Check.atirador(this.classe)) {
            return Calculos.arredondar((this.lvl * c3) + 5 + (this.alma * c3) + this.espiritualidade + this.bonusEspirito);
        }

        if (Check.amaldiçoado(this.classe)) {
            if (Check.xama(this.subclasse)) {
                return Calculos.arredondar((this.lvl * c5) + 10 + (this.alma * c5) + (this.espiritualidade * c5) + this.bonusEspirito);
            }
            return Calculos.arredondar((this.lvl * c4) + 10 + (this.alma * c5) + (this.espiritualidade * c4) + this.bonusEspirito);
        }

        return Calculos.arredondar((this.lvl * c3) + 5 + (this.alma * c3) + this.espiritualidade + this.bonusEspirito);
    }
}

// Exemplo de uso:
// const player = new PlayerTimberlin(
//     "Arthus", "Desafiante", "Berserk", "Manipulador de alma", null, null, 
//     "Humano", 10, 5, 5, 3, 4, 6, 3, 7, 5, 2, 0, 0, 0, 0
// );
// console.log(player.hp, player.stamina, player.pontos_alma, player.espirito);