import { useMemo, useState } from "react";

const fallbackGifts = [
  {
    id: 1,
    name: "Kit almofadas",
    category: "Sala",
    store: "Shopee",
    link: "https://br.shp.ee/KSdZ6Jvo",
    image:
      "/produtos/almofadas.png",
  },
  {
    id: 2,
    name: "Cobre leito",
    category: "Quarto",
    store: "Amazon",
    link: "https://a.co/d/07E5hWy2",
    image:
      "/produtos/cobre-leito.png",
  },
  {
    id: 3,
    name: "Jogo de talheres",
    category: "Cozinha",
    store: "Shopee",
    link: "https://br.shp.ee/a76nJWoF",
    image:
      "/produtos/garfo.png",
  },
  {
    id: 4,
    name: "Jogo de lençol",
    category: "Quarto",
    store: "Amazon",
    link: "https://a.co/d/037Hlzw5",
    image:
      "/produtos/lençol.png",
  },
  {
    id: 5,
    name: "Cesto de roupa bambu",
    category: "Lavanderia",
    store: "Amazon",
    link: "https://www.amazon.com.br/s?k=cesto+de+bambu+roupa+suja+60l",
    image:
      "/produtos/cesto.png",
  },
  {
    id: 6,
    name: "Jogo de panelas",
    category: "Cozinha",
    store: "Shopee",
    link: "https://br.shp.ee/rW2yGfm1",
    image:
      "/produtos/panela.png",
  },
  {
    id: 7,
    name: "Manta para sofá",
    category: "Sala",
    store: "Amazon",
    link: "https://a.co/d/0jf16eo3",
    image:
      "/produtos/manta.png",
  },
  {
    id: 8,
    name: "Jogo de copos",
    category: "Jantar",
    store: "Amazon",
    link: "https://a.co/d/0en1nd5q",
    image:
      "/produtos/copo.png",
  },
  {
    id: 9,
    name: "Kit galeteiro",
    category: "Cozinha",
    store: "Shopee",
    link: "https://br.shp.ee/V27EcDsh",
    image:
      "/produtos/galeteiro.png",
  },
  {
    id: 10,
    name: "Lixo grande",
    category: "Cozinha",
    store: "Shopee",
    link: "https://br.shp.ee/fh5eyFGQ",
    image:
      "/produtos/lixeira.png",
  },
  {
    id: 11,
    name: "Kit toalha",
    category: "Banho",
    store: "Shopee",
    link: "https://br.shp.ee/Ft8PPMBd",
    image:
      "/produtos/toalha.png",
  },
  {
    id: 12,
    name: "Kit pano de prato",
    category: "Cozinha",
    store: "Amazon",
    link: "https://a.co/d/0675VRqC",
    image:
      "/produtos/pano.png",
  },
  {
    id: 13,
    name: "Mixer",
    category: "Eletro",
    store: "Amazon",
    link: "https://www.amazon.com.br/Mixer-Brit%C3%A2nia-BMX350P-Preto-127V/dp/B097KP1641/ref=sr_1_7?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1HUW4LMMINQKJ&dib=eyJ2IjoiMSJ9.mRG6KujGxOo_k13HlM2f-TFHe0lo1S3k17IhcahonOJAlZ0RcYP2545qLW9Cg5HhRToTKRplnzQySkJaXdF4ngQxAZ32VsqnhJ9lX2dOhF1wl0FJgNE6V3mfBw3E2tjYH8k2b89B8V9eioWukBibrwdUoXy2ar71Jb5aRphK7OOf0V-sjf3d3lsJlSoWTZ14uhxYYvpjyG2pV_xt4LdimRd4TNTWYK65Zliz3u2ijYzZB7x5LGDEn7_D1RKoH1F0xjpQHe2HptYHRAJO3ladCPlc6nD0FE-tswpWJLr9sk8.gyR7s30hdzyozKJzgKq-f5e9u_z0K-O65shob-EN2DA&dib_tag=se&keywords=mixer&qid=1774017347&sprefix=mixer%2Caps%2C231&sr=8-7",
    image:
      "/produtos/mixer.png",
  },
  {
    id: 14,
    name: "Porta tempero hermético",
    category: "Cozinha",
    store: "Amazon",
    link: "https://a.co/d/0alPhnY6",
    image:
      "/produtos/tempero.png",
  },
  {
    id: 15,
    name: "Aspirador vertical",
    category: "Casa",
    store: "Shopee",
    link: "https://br.shp.ee/rjSaYM4r",
    image:
      "/produtos/aspirador.png",
  },
  {
    id: 16,
    name: "Passadeira",
    category: "Quarto",
    store: "Amazon",
    link: "https://a.co/d/0hUfYLD7",
    image:
      "/produtos/passadeira.png",
  },
  {
    id: 18,
    name: "Ajuda para mobiliar a casa",
    category: "Pix",
    store: "100,00",
    link: "44730696808",
    image: "/produtos/moveis.png",
  },
  {
    id: 19,
    name: "Ajuda para mobiliar a casa",
    category: "Pix",
    store: "200,00",
    link: "44730696808",
    image: "/produtos/moveis.png",
  },
  {
    id: 20,
    name: "Ajuda para mobiliar a casa",
    category: "Pix",
    store: "300,00",
    link: "44730696808",
    image: "/produtos/moveis.png",
  },
];

export default function App() {
  const [copiedId, setCopiedId] = useState(null);
  const totalItems = useMemo(() => fallbackGifts.length, []);

  async function handleCopy(link, id) {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch (e) {
      alert("Não foi possível copiar o link.");
    }
  }

  return (
    <div className="page">
      <section className="couple-section">
        <div className="container couple-box">
          <img
            src="/produtos/casal1.jpeg"
            alt="Nathalia e Flávio"
            className="couple-photo"
          />

          <span className="couple-badge">Jantar de noivado e Chá de panela</span>

          <h1 className="couple-names">Nathalia & Flávio</h1>

          <p className="couple-text">
           
            <br />
            Estamos muito felizes em compartilhar esse momento tão importante da nossa história com você.
          </p>

          <div className="top-buttons">
            <a href="#lista" className="primary-btn">
              Ver presentes
            </a>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSera3rl81ROd2bT3puqyos4tEd0ET3hXk4OPBtvyvNOm5DRCg/viewform?usp=dialog"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              Confirmar presença
            </a>
          </div>
        </div>
      </section>

     

      <section id="lista" className="list-section">
        <div className="container">
          <div className="section-head">
            <div>
              
              <h2>Lista de presentes</h2>
            </div>
            <p>
            </p>
          </div>

          <div className="gifts-grid">
            {fallbackGifts.map((gift) => (
              <article key={gift.id} className="gift-card">
                <img src={gift.image} alt={gift.name} className="gift-image" />

                <div className="gift-content">
                  <div className="gift-top">
                    <span className="gift-category">{gift.category}</span>
                    <span className="gift-store">{gift.store}</span>
                  </div>

                  <h3>{gift.name}</h3>

                  <div className="gift-actions">
                   {gift.category === "Pix" ? (
  <button
    className="buy-btn"
    onClick={() => handleCopy(gift.link, gift.id)}
  >
    {copiedId === gift.id ? "Chave copiada 💖" : "Copiar chave Pix"}
  </button>
) : (
  <a
    href={gift.link}
    target="_blank"
    rel="noreferrer"
    className="buy-btn"
  >
    Comprar presente
  </a>
)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}