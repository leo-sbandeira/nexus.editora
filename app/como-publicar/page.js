import CabecalhoPagina from "@/components/CabecalhoPagina";
import EstruturaCapa from "@/components/EstruturaCapa";

export const metadata = {
  title: "Como publicar",
};

const ID_MODELO = "1Bt5V9HIvKQPAoW8QfkVV59JT5V6-SyAMQBNQ4Cqxlfk";
const LINK_COPIA = `https://docs.google.com/document/d/${ID_MODELO}/copy`;
const LINK_DOCX = `https://docs.google.com/document/d/${ID_MODELO}/export?format=docx`;

const PASSOS = [
  {
    titulo: "Envie sua proposta",
    texto:
      "Escreva para nexus.palmas@gmail.com com o título provisório da obra, um resumo de uma página, o nome e a mini biografia de cada autor ou organizador e, se já existir, o texto completo em .doc, .docx ou por link compartilhado do Google Docs.",
  },
  {
    titulo: "Avaliação editorial",
    texto:
      "A equipe da Nexus lê a proposta, verifica se ela se encaixa na linha editorial da editora e responde por e-mail com o resultado e, se for o caso, com pedidos de ajuste.",
  },
  {
    titulo: "Revisão e diagramação",
    texto:
      "Com a obra aprovada, combinamos com o autor a revisão do texto e a ficha catalográfica. A capa é de responsabilidade dos autores, conforme as regras desta página.",
  },
  {
    titulo: "Publicação em acesso aberto",
    texto:
      "A obra entra no catálogo em PDF, com download gratuito, página própria, citação pronta em ABNT e APA e contadores públicos de visualizações e downloads.",
  },
];

function Secao({ titulo, children }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold text-azul">{titulo}</h2>
      <div className="mt-4 space-y-4 text-justify leading-relaxed text-preto/80">{children}</div>
    </section>
  );
}

function Item({ titulo, children }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-azul">{titulo}</h3>
      <div className="mt-2 space-y-3">{children}</div>
    </div>
  );
}

const BOTAO = "inline-block bg-azul px-5 py-3 font-medium text-branco hover:bg-azul-escuro";
const BOTAO_CLARO = "inline-block border border-azul px-5 py-3 font-medium text-azul hover:bg-cinza-claro";

export default function ComoPublicar() {
  return (
    <div>
      <CabecalhoPagina
        titulo="Como publicar"
        texto="A Nexus Editora publica livros em acesso aberto. Veja como enviar sua proposta."
      />
      <section className="mx-auto max-w-3xl px-6 py-14">
        <ol className="space-y-8">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="grid grid-cols-[auto_1fr] gap-5">
              <span className="flex h-10 w-10 items-center justify-center bg-azul text-lg font-semibold text-branco" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h2 className="text-xl font-semibold text-azul">{p.titulo}</h2>
                <p className="mt-2 text-justify leading-relaxed text-preto/80">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <Secao titulo="Modelo do livro">
          <p>
            Use o modelo da editora para preparar o manuscrito. Ele já traz a página de rosto, o verso com a ficha
            catalográfica, os elementos pré-textuais opcionais, os estilos de capítulo e seção e as referências, no
            formato 16 x 23 cm.
          </p>
          <p className="flex flex-wrap gap-3 pt-2">
            <a href={LINK_COPIA} target="_blank" rel="noopener noreferrer" className={BOTAO}>
              Fazer uma cópia no Google Docs
            </a>
            <a href={LINK_DOCX} className={BOTAO_CLARO}>
              Baixar em .docx
            </a>
          </p>
        </Secao>

        <Secao titulo="Envio do manuscrito">
          <p>
            A submissão do manuscrito deve ser feita em arquivo <strong>.doc</strong> ou <strong>.docx</strong>, ou por{" "}
            <strong>link compartilhado do Google Docs</strong>.
          </p>
        </Secao>

        <Secao titulo="Formato e número de páginas">
          <p>
            O formato dos livros é <strong>16 x 23 cm</strong>, tamanho padrão do mercado editorial no Brasil.
          </p>
          <p>
            O miolo deve ter no <strong>mínimo 50 páginas</strong>, sem limite máximo.
          </p>
          <p>
            <strong>Regra da lombada:</strong> para que o livro tenha lombada quadrada (colada), o miolo precisa ter no
            mínimo 60 páginas. Obras com menos de 60 páginas recebem acabamento grampeado.
          </p>
        </Secao>

        <Secao titulo="Custos editoriais, ISBN e DOI">
          <p>
            Os custos editoriais incluem o <strong>ISBN</strong> e a <strong>ficha catalográfica</strong>, contratados
            pela editora junto à Câmara Brasileira do Livro (CBL).
          </p>
          <p>
            Exige-se um ISBN para a versão física e outro para a versão digital. O código de barras não é necessário na
            versão digital e fica a critério do autor.
          </p>
          <p>
            O <strong>DOI</strong> pode ser atribuído à obra inteira ou a cada capítulo, a critério do autor, e é
            contratado junto à Even3.
          </p>
        </Secao>

        <Secao titulo="Capa">
          <p>
            A capa é de responsabilidade dos autores e deve ser entregue em <strong>.png</strong> ou <strong>.jpg</strong>,
            em alta qualidade e no formato do modelo abaixo, com até 50 MB. As medidas da capa dependem do tamanho do
            miolo (16 x 23 cm) e do número de páginas, que define a largura da lombada.
          </p>

          <Item titulo="Material">
            <p>
              A capa é impressa em papel cartão de 250 g/m², sempre em cores, com laminação fosca (a mais escolhida) ou
              brilhante. Não há capa dura nem acabamentos especiais, como alto relevo ou verniz localizado.
            </p>
          </Item>

          <Item titulo="Estrutura">
            <p>
              A capa é composta de capa, contracapa, lombada e, se houver, orelhas, além da <strong>sangria</strong> e da
              margem de segurança. Inclua sempre a sangria, para que o corte não saia errado. Mantenha textos e elementos
              importantes dentro da margem de segurança.
            </p>
            <p>
              Para ter lombada, o livro precisa de pelo menos 60 páginas. Abaixo disso, o livro é grampeado.
            </p>
            <p>
              As orelhas são opcionais e sempre em par, do mesmo tamanho, de 5 a 10 cm. Não é possível aplicar imagem
              nem texto na parte interna da capa.
            </p>
            <EstruturaCapa orelhas={false} />
            <EstruturaCapa orelhas />
          </Item>

          <Item titulo="Código de barras">
            <p>
              Deixe livre, na contracapa, o espaço do código de barras de controle, que é impresso em todos os livros.
              Sua posição é fixa: 1 cm acima da margem inferior e 1 cm à esquerda da dobra da lombada (ou do grampo). O
              tamanho é de 7 x 2 cm.
            </p>
            <p>
              Quando a obra tem ISBN na versão física, o código de barras do ISBN é impresso acima do de controle, e a
              área reservada passa a ser de 7 x 5 cm.
            </p>
          </Item>

          <Item titulo="Sobre o tom">
            <p>
              O tom da capa impressa, e do miolo quando colorido, pode variar de um pedido para outro, por causa da
              tela usada na criação, das máquinas de impressão e de outros fatores. A variação de tom não prejudica a
              leitura. A cor, no entanto, não deve variar.
            </p>
          </Item>
        </Secao>

        <div className="mt-14 bg-cinza-claro p-6">
          <h2 className="text-lg font-semibold text-azul">Enviar proposta</h2>
          <p className="mt-2 text-preto/80">
            <a href="mailto:nexus.palmas@gmail.com?subject=Proposta%20de%20obra" className="font-medium text-azul underline underline-offset-4">
              nexus.palmas@gmail.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
