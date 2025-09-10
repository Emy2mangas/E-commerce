import * as readlineSync from "readline-sync";
import { Ebook } from "./model/ebook";
import { Fisico } from "./model/fisico";

export function main() {

    const livros: (Ebook | Fisico)[] = [];

    while (true) {
console.log("\n=====================================================");
console.log("                    BIBLIOTECA ATENA                   ");
console.log("=====================================================\n");

console.log(" 1 - Adicionar Ebook");
console.log(" 2 - Listar todos os livros");
console.log(" 3 - Buscar livro por título");
console.log(" 4 - Apagar livro");
console.log(" 5 - Sair\n");

const opcao = readlineSync.questionInt(" Entre com a opção desejada: ");

        switch (opcao) {
            case 1:
                console.log("\nAdicionar Ebook\n");
                const titulo = readlineSync.question("Título: ");
                const autor = readlineSync.question("Autor: ");
                const tipo = readlineSync.questionInt("Tipo (1-Ebook, 2-Físico): ");
                const valor = readlineSync.questionFloat("Valor: ");
                
                if (tipo === 1) {
                    const novoEbook = Ebook.adicionarEbook(titulo, autor, tipo, valor);
                    livros.push(novoEbook);
                    console.log("Ebook adicionado com sucesso!");
                } else {
                    const novoFisico = new Fisico(titulo, autor, tipo, valor);
                    livros.push(novoFisico);
                    console.log("Livro físico adicionado com sucesso!");
                }
                break;

            case 2:
                console.log("\nListar todos os livros\n");
                livros.forEach(l => l.visualizar());
                break;

            case 3:
                console.log("\nBuscar livro por título\n");
                const busca = readlineSync.question("Digite o título do livro: ");
                const encontrados = livros.filter(l => l.titulo.toLowerCase().includes(busca.toLowerCase()));
                if (encontrados.length > 0) {
                    encontrados.forEach(l => l.visualizar());
                } else {
                    console.log("Nenhum livro encontrado com esse título!");
                }
                break;

            case 4:
                console.log("\nApagar livro\n");
                const apagarTitulo = readlineSync.question("Digite o título do livro a apagar: ");
                const indice = livros.findIndex(l => l.titulo.toLowerCase() === apagarTitulo.toLowerCase());
                if (indice !== -1) {
                    livros.splice(indice, 1);
                    console.log("Livro apagado com sucesso!");
                } else {
                    console.log("Livro não encontrado!");
                }
                break;

            case 5:
                console.log("\nBIBLIOTECA ATENA - A cada livro, um novo universo!");
                sobre();
                process.exit(0);

            default:
                console.log("\nOpção Inválida!\n");
        }
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Emily Mangas de Oliveira");
    console.log("Generation Brasil - emily2mangas@gmail.com");
    console.log("https://github.com/Emy2mangas");
    console.log("*****************************************************");
}

main();