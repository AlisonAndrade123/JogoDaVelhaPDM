import { Jogador } from "./Jogador";
import { Partida } from "./Partida";

export class Jogo {
    private jogador1: Jogador;
    private jogador2: Jogador;
    private numeroPartidas: number = 0;

    constructor(j1: Jogador, j2: Jogador) {
        this.jogador1 = j1;
        this.jogador2 = j2;
    }

    getJogador1(): Jogador { return this.jogador1; }
    getJogador2(): Jogador { return this.jogador2; }
    getNumeroPartidas(): number { return this.numeroPartidas; }
    
    incrementaPartidas(): void { this.numeroPartidas++; }
    
    iniciaPartida(): Partida {
        this.incrementaPartidas();
        return new Partida(this.jogador1, this.jogador2);
    }

    reiniciaJogo(): void { 
        this.numeroPartidas = 0;
        this.jogador1.reinicia();
        this.jogador2.reinicia();
    }
}