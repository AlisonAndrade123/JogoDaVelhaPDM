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
        let melhorPontuacao = -Infinity;
        let jogada: [number, number] = [0, 0];

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (tabuleiro[i][j] === null) {
                    tabuleiro[i][j] = Peca.Circulo; 
                    let pontuacao = this.minimax(tabuleiro, 0, false);
                    tabuleiro[i][j] = null; 

                    if (pontuacao > melhorPontuacao) {
                        melhorPontuacao = pontuacao;
                        jogada = [i, j];
                    }
                }
            }
        }
        return jogada;
    }

    private minimax(tabuleiro: (Peca | null)[][], profundidade: number, ehMaximizando: boolean): number {
        const resultado = this.verificarGanhadorSimulado(tabuleiro);
        
        if (resultado === 'O') return 10 - profundidade; 
        if (resultado === 'X') return profundidade - 10; 
        if (this.estaCheio(tabuleiro)) return 0;         

        if (ehMaximizando) {
            let melhorPonto = -Infinity;
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    if (tabuleiro[i][j] === null) {
                        tabuleiro[i][j] = Peca.Circulo;
                        let ponto = this.minimax(tabuleiro, profundidade + 1, false);
                        tabuleiro[i][j] = null;
                        melhorPonto = Math.max(ponto, melhorPonto);
                    }
                }
            }
            return melhorPonto;
        } else {
            let melhorPonto = Infinity;
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    if (tabuleiro[i][j] === null) {
                        tabuleiro[i][j] = Peca.Xis;
                        let ponto = this.minimax(tabuleiro, profundidade + 1, true);
                        tabuleiro[i][j] = null;
                        melhorPonto = Math.min(ponto, melhorPonto);
                    }
                }
            }
            return melhorPonto;
        }
    }

    private verificarGanhadorSimulado(b: (Peca | null)[][]): string | null {
        const linhas = [
            [[0, 0], [0, 1], [0, 2]], [[1, 0], [1, 1], [1, 2]], [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1]], [[0, 2], [1, 2], [2, 2]],
            [[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 1], [2, 0]]
        ];
        for (let comb of linhas) {
            const [p1, p2, p3] = comb;
            if (b[p1[0]][p1[1]] && b[p1[0]][p1[1]] === b[p2[0]][p2[1]] && b[p1[0]][p1[1]] === b[p3[0]][p3[1]]) {
                return b[p1[0]][p1[1]];
            }
        }
        return null;
    }

    private estaCheio(b: (Peca | null)[][]): boolean {
        return b.every(linha => linha.every(casa => casa !== null));
    }
}