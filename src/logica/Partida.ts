import { Peca, SituacaoPartida } from "./Enums";
import { Jogador } from "./Jogador";

export class Partida {
    private jogador1: Jogador;
    private jogador2: Jogador;
    private tabuleiro: (Peca | null)[][] = Array(3).fill(null).map(() => Array(3).fill(null));
    private vezJogador1: boolean = true;

    constructor(jogador1: Jogador, jogador2: Jogador) {
        this.jogador1 = jogador1;
        this.jogador2 = jogador2;
    }

    getJogador1(): Jogador { return this.jogador1; }
    getJogador2(): Jogador { return this.jogador2; }
    getTabuleiro(): (Peca | null)[][] { return this.tabuleiro; }
    getVezJogador1(): boolean { return this.vezJogador1; }

    joga(linha: number, coluna: number): boolean {
        if (this.tabuleiro[linha][coluna] !== null) return false;
        
        this.tabuleiro[linha][coluna] = this.vezJogador1 ? Peca.Xis : Peca.Circulo;
        this.vezJogador1 = !this.vezJogador1;
        return true;
    }

    verificaFim(): SituacaoPartida {
        const b = this.tabuleiro;
        
        const combinacoes = [
            [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],
            [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],
            [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]]
        ];

        for (let comb of combinacoes) {
            const [a, b1, c] = comb;
            if (b[a[0]][a[1]] !== null && 
                b[a[0]][a[1]] === b[b1[0]][b1[1]] && 
                b[a[0]][a[1]] === b[c[0]][c[1]]) {
                return b[a[0]][a[1]] === Peca.Xis ? SituacaoPartida.VitoriaJogador1 : SituacaoPartida.VitoriaJogador2;
            }
        }

        if (!b.flat().includes(null)) return SituacaoPartida.Empate;
        return SituacaoPartida.EmAndamento;
    }
}