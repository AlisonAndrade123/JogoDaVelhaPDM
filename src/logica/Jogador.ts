import { Peca } from "./Enums";

export class Jogador {
    private nome: string;
    private vitorias: number = 0;

    constructor(nome: string) {
        this.nome = nome;
    }

    getNome(): string { return this.nome; }
    getVitorias(): number { return this.vitorias; }
    adicionaVitoria(): void { this.vitorias++; }
    reinicia(): void { this.vitorias = 0; }
}

export class JogadorAutomatizado extends Jogador {
    realizaJogada(tabuleiro: (Peca | null)[][]): [number, number] {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (tabuleiro[i][j] === null) return [i, j];
            }
        }
        return [0, 0];
    }
}