/* ==========================================================================
   MG MOBILIÁRIO — SCRIPT PRINCIPAL
   Responsável por: mosaico hero, filtros do portfólio, lightbox,
   carrossel infinito de avaliações, formulário, menu mobile,
   scroll reveal, botão flutuante.
   Tudo em português de Angola.
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     VARIÁVEIS GLOBAIS
     ====================================================================== */
  const NUMERO_WHATSAPP = "244923456789";
  const MENSAGEM_PADRAO = "Olá MG Mobiliário, gostaria de pedir um orçamento.";

  /* ======================================================================
     1. MOSAICO HERO — 48 células que viram em cascata aleatória
     ====================================================================== */
  function inicializarMosaicoHero() {
    const grelha = document.getElementById("heroGrelha");
    if (!grelha) return;

    const totalCelulas = 48;
    const celulas = [];
    // Usando a imagem da sala de estar completa para o mosaico do hero
    const imagemHero =
      "https://z-cdn-media.chatglm.cn/files/d4a9dbb4-18cc-4219-9ee5-10fb92fdb60c.jpeg?auth_key=1886607621-6f2a0405b4a34831b03a2598c3e56c1d-0-aa2b8801a33c28486e505ad18c450da4";

    // 6 células pretas para criar ritmo visual
    const indicesPretos = new Set();
    while (indicesPretos.size < 6) {
      indicesPretos.add(Math.floor(Math.random() * totalCelulas));
    }

    // Cria as células com posições de background
    for (let i = 0; i < totalCelulas; i++) {
      const celula = document.createElement("div");
      celula.className = "celula-hero";

      if (indicesPretos.has(i)) {
        celula.classList.add("celula-hero--preta");
      } else {
        celula.style.backgroundImage = `url(${imagemHero})`;
        const coluna = i % 8;
        const linha = Math.floor(i / 8);
        celula.style.backgroundPosition = `${(coluna / 7) * 100}% ${(linha / 5) * 100}%`;
      }

      celula.style.left = `${(i % 8) * 12.5}%`;
      celula.style.top = `${Math.floor(i / 8) * (100 / 6)}%`;
      celula.style.width = "12.5%";
      celula.style.height = `${100 / 6}%`;

      grelha.appendChild(celula);
      celulas.push(celula);
    }

    // Ordem aleatória para a cascata
    const ordem = [...Array(totalCelulas).keys()].sort(
      () => Math.random() - 0.5,
    );

    ordem.forEach((indice, posicao) => {
      setTimeout(
        () => {
          celulas[indice].classList.add("celula-hero--visivel");
        },
        posicao * 35 + 200,
      );
    });
  }

  /* ======================================================================
     2. CABEÇALHO — recolher ao fazer scroll
     ====================================================================== */
  function inicializarCabecalho() {
    const cabecalho = document.getElementById("cabecalho");
    if (!cabecalho) return;

    let ultimaPosicao = 0;

    window.addEventListener("scroll", () => {
      const posicaoAtual = window.scrollY;

      if (posicaoAtual > 50) {
        cabecalho.classList.add("recolhido");
      } else {
        cabecalho.classList.remove("recolhido");
      }

      ultimaPosicao = posicaoAtual;
    });
  }

  /* ======================================================================
     3. MENU MOBILE — abrir e fechar
     ====================================================================== */
  function inicializarMenuMobile() {
    const hamburger = document.getElementById("hamburger");
    const menuMobile = document.getElementById("menuMobile");
    const overlay = document.getElementById("overlayMenu");
    if (!hamburger || !menuMobile || !overlay) return;

    function abrirMenu() {
      hamburger.classList.add("activo");
      menuMobile.classList.add("activo");
      overlay.classList.add("activo");
      hamburger.setAttribute("aria-expanded", "true");
      menuMobile.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function fecharMenu() {
      hamburger.classList.remove("activo");
      menuMobile.classList.remove("activo");
      overlay.classList.remove("activo");
      hamburger.setAttribute("aria-expanded", "false");
      menuMobile.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", () => {
      if (menuMobile.classList.contains("activo")) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });

    overlay.addEventListener("click", fecharMenu);

    // Fecha o menu ao clicar num link
    const links = menuMobile.querySelectorAll("a");
    links.forEach((link) => link.addEventListener("click", fecharMenu));

    // Fecha com a tecla ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuMobile.classList.contains("activo")) {
        fecharMenu();
      }
    });
  }

  /* ======================================================================
     4. PORTFÓLIO — dados, renderização, filtros e lightbox
     ====================================================================== */
  const portfolioItens = [
    {
      id: 1,
      categoria: "projectos",
      titulo: "Sala de Estar Completa",
      descricao: "Móveis de sala personalizados",
      imagem: "./img/sala2.jpeg",
      tamanho: "largo",
    },
    {
      id: 2,
      categoria: "cozinhas",
      titulo: "Cozinha Planeada Moderna",
      descricao: "Cozinha planeada com ilha",
      imagem: "./img/cozinha2.jpeg",
      tamanho: "normal",
    },
    {
      id: 3,
      categoria: "projectos",
      titulo: "Painel de TV em Madeira",
      descricao: "Instalação de painel e estante",
      imagem: "./img/painel.jpeg",
      tamanho: "normal",
    },
    {
      id: 4,
      categoria: "armarios",
      titulo: "Guarda-Roupa Minimalista",
      descricao: "Guarda-roupa com prateleiras abertas",
      imagem: "./img/guarda-roupa2.jpeg",
      tamanho: "retrato",
    },
    {
      id: 5,
      categoria: "projectos",
      titulo: "Entrega e Instalação",
      descricao: "Equapa em fase de instalação",
      imagem: "./img/entrega.jpeg",
      tamanho: "largo",
    },
    {
      id: 6,
      categoria: "armarios",
      titulo: "Móvel de Casa de Banho",
      descricao: "Móvel sob medida com espelho",
      imagem: "./img/móvel.jpeg",
      tamanho: "normal",
    },
    {
      id: 7,
      categoria: "projectos",
      titulo: "Projecto Comercial",
      descricao: "Balcão e estantes personalizadas",
      imagem: "./img/comercial.jpeg",
      tamanho: "retrato",
    },
    {
      id: 8,
      categoria: "projectos",
      titulo: "Avaliação em Obra",
      descricao: "Acompanhamento com o cliente",
      imagem: "./img/avaliacaoobra.jpeg",
      tamanho: "normal",
    },
    {
      id: 9,
      categoria: "projectos",
      titulo: "Produção Artesanal",
      descricao: "Trabalho manual na oficina",
      imagem: "./img/producaoartesanal.jpeg",
      tamanho: "largo",
    },
    {
      id: 10,
      categoria: "projectos",
      titulo: "Estufamento e Revestimento",
      descricao: "Fase de acabamentos em obra",
      imagem: "./img/estufamento.jpeg",
      tamanho: "normal",
    },
    {
      id: 11,
      categoria: "cozinhas",
      titulo: "Ilha de Cozinha",
      descricao: "Bancada e armários inferiores",
      imagem: "./img/ilhadecozinha.jpeg",
      tamanho: "normal",
    },
    {
      id: 12,
      categoria: "projectos",
      titulo: "Móveis Sob Medida",
      descricao: "Projecto finalizado em Luanda",
      imagem: "./img/sobmedida.jpeg",
      tamanho: "retrato",
    },
  ];

  function renderizarPortfolio() {
    const grelha = document.getElementById("portfolioGrelha");
    if (!grelha) return;

    grelha.innerHTML = "";

    portfolioItens.forEach((item, indice) => {
      const artigo = document.createElement("article");
      artigo.className = `portfolio-item portfolio-item--${item.tamanho}`;
      artigo.dataset.categoria = item.categoria;
      artigo.dataset.id = item.id;
      artigo.style.setProperty("--i", indice);

      artigo.innerHTML = `
        <div class="portfolio-item__moldura">
          <img class="portfolio-item__imagem"
               src="${item.imagem}"
               alt="${item.titulo} — trabalho da MG Mobiliário em Luanda"
               loading="lazy">
          <div class="portfolio-item__info">
            <div class="portfolio-item__categoria">${item.categoria}</div>
            <div class="portfolio-item__titulo">${item.titulo}</div>
          </div>
        </div>
      `;

      artigo.addEventListener("click", () => abrirLightbox(item.id));
      grelha.appendChild(artigo);
    });
  }

  function inicializarFiltros() {
    const botoes = document.querySelectorAll(".filtro-botao");
    if (!botoes.length) return;

    botoes.forEach((botao) => {
      botao.addEventListener("click", () => {
        const filtro = botao.dataset.filtro;

        botoes.forEach((b) => {
          b.classList.remove("activo");
          b.setAttribute("aria-selected", "false");
        });
        botao.classList.add("activo");
        botao.setAttribute("aria-selected", "true");

        const itens = document.querySelectorAll(".portfolio-item");
        itens.forEach((item) => {
          if (filtro === "todos" || item.dataset.categoria === filtro) {
            item.classList.remove("escondido");
          } else {
            item.classList.add("escondido");
          }
        });
      });
    });
  }

  /* ======================================================================
     5. LIGHTBOX
     ====================================================================== */
  let lightboxActual = 0;
  let lightboxItensVisiveis = [];

  function abrirLightbox(id) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    // Filtra apenas itens visíveis (respeita o filtro activo)
    lightboxItensVisiveis = portfolioItens.filter((item) => {
      const elemento = document.querySelector(
        `.portfolio-item[data-id="${item.id}"]`,
      );
      return elemento && !elemento.classList.contains("escondido");
    });

    lightboxActual = lightboxItensVisiveis.findIndex((item) => item.id === id);
    if (lightboxActual === -1) return;

    actualizarLightbox();
    lightbox.classList.add("activo");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function fecharLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    lightbox.classList.remove("activo");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function actualizarLightbox() {
    const item = lightboxItensVisiveis[lighboxActual];
    if (!item) return;

    const imagem = document.getElementById("lightboxImagem");
    const titulo = document.getElementById("lightboxTitulo");
    const categoria = document.getElementById("lightboxCategoria");

    if (imagem) {
      imagem.src = item.imagem;
      imagem.alt = item.titulo;
    }
    if (titulo) titulo.textContent = item.titulo;
    if (categoria) categoria.textContent = item.categoria;
  }

  function navegarLightbox(direccao) {
    if (!lightboxItensVisiveis.length) return;
    lightboxActual =
      (lightboxActual + direccao + lightboxItensVisiveis.length) %
      lightboxItensVisiveis.length;
    actualizarLightbox();
  }

  function inicializarLightbox() {
    const fechar = document.getElementById("lightboxFechar");
    const anterior = document.getElementById("lightboxAnterior");
    const proximo = document.getElementById("lightboxProximo");
    const lightbox = document.getElementById("lightbox");

    if (fechar) fechar.addEventListener("click", fecharLightbox);
    if (anterior) anterior.addEventListener("click", () => navegarLightbox(-1));
    if (proximo) proximo.addEventListener("click", () => navegarLightbox(1));

    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) fecharLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("activo")) return;
      if (e.key === "Escape") fecharLightbox();
      if (e.key === "ArrowLeft") navegarLightbox(-1);
      if (e.key === "ArrowRight") navegarLightbox(1);
    });
  }

  /* ======================================================================
     6. CARROSSEL DE AVALIAÇÕES — infinito e contínuo
     ====================================================================== */
  const avaliacoes = [
    {
      nome: "Joana Mendes",
      iniciais: "JM",
      projecto: "Sofá de canto",
      comentario:
        "Encomendei um sofá de canto e fiquei fascinada com a qualidade. Acabamento impecável, madeira maciça e o conforto é extraordinário. A MG Mobiliário superou as minhas expectativas. Recomendo a olhos fechados!",
    },
    {
      nome: "Carlos Eduardo",
      iniciais: "CE",
      projecto: "Cozinha planeada",
      comentario:
        "A cozinha que a MG fez para a minha casa é simplesmente perfeita. Cada detalhe foi pensado. A equipa é profissional, cumpriu prazos e o resultado é de outro nível. Cinco estrelas merecidas!",
    },
    {
      nome: "Ana Beatriz",
      iniciais: "AB",
      projecto: "Quarto completo",
      comentario:
        "Procurei várias moveleiras em Luanda e nenhuma me passou tanta confiança quanto a MG. O meu quarto ficou um sonho. Atendimento personalizado e qualidade que se sente.",
    },
    {
      nome: "Pedro Almeida",
      iniciais: "PA",
      projecto: "Armário walk-in",
      comentario:
        "Trabalho impecável. O closet ficou exactamente como imaginei. Madeiros experientes, materiais de primeira e acabamento à mão que faz diferença. Vale cada kwanza investido.",
    },
    {
      nome: "Marta Silva",
      iniciais: "MS",
      projecto: "Sala de estar",
      comentario:
        "A MG Mobiliário transformou a minha sala. Móveis elegantes, resistentes e com aquele toque artesanal que não se encontra em mais nenhum lado. Estou absolutamente encantada com o resultado!",
    },
    {
      nome: "Rui Fortunato",
      iniciais: "RF",
      projecto: "Escritório doméstico",
      comentario:
        "Profissionalismo do início ao fim. Visitei a oficina em Cacuaco e fiquei impressionado com a organização. O meu escritório ficou funcional e bonito. Cinco estrelas sem hesitação.",
    },
    {
      nome: "Domingas António",
      iniciais: "DA",
      projecto: "Móveis de cozinha",
      comentario:
        "Encomendei a cozinha há dois anos e continua como nova. A durabilidade é impressionante. A MG usa materiais de verdade, não é borla. Estou muito satisfeita e já recomendei a várias amigas.",
    },
    {
      nome: "Hélder Castro",
      iniciais: "HC",
      projecto: "Projecto personalizado",
      comentario:
        "Tinha uma ideia muito específica para a minha sala e a MG conseguiu materializar perfeitamente. A capacidade de ouvir o cliente e traduzir em mobiliário é rara. Cinco estrelas bem ganhas!",
    },
  ];

  function renderizarCarrossel() {
    const pista = document.getElementById("carrosselPista");
    if (!pista) return;

    // Duplica as avaliações para garantir loop infinito perfeito
    const avaliacoesDuplicadas = [...avaliacoes, ...avaliacoes];

    avaliacoesDuplicadas.forEach((avaliacao) => {
      const cartao = document.createElement("article");
      cartao.className = "avaliacao-cartao";

      const estrelas = Array(5)
        .fill(
          '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
        )
        .join("");

      cartao.innerHTML = `
        <div class="avaliacao-cartao__estrelas">${estrelas}</div>
        <p class="avaliacao-cartao__texto">"${avaliacao.comentario}"</p>
        <div class="avaliacao-cartao__cliente">
          <div class="avaliacao-cartao__avatar">${avaliacao.iniciais}</div>
          <div class="avaliacao-cartao__cliente-info">
            <div class="avaliacao-cartao__nome">${avaliacao.nome}</div>
            <div class="avaliacao-cartao__projecto">${avaliacao.projecto}</div>
          </div>
        </div>
      `;

      pista.appendChild(cartao);
    });
  }

  /* ======================================================================
     7. FORMULÁRIO DE ORÇAMENTO — validação e envio
     ====================================================================== */
  function inicializarFormulario() {
    const formulario = document.getElementById("formularioOrcamento");
    if (!formulario) return;

    const campos = {
      nome: {
        elemento: document.getElementById("campoNome"),
        erro: document.getElementById("erroNome"),
      },
      telefone: {
        elemento: document.getElementById("campoTelefone"),
        erro: document.getElementById("erroTelefone"),
      },
      tipo: {
        elemento: document.getElementById("campoTipo"),
        erro: document.getElementById("erroTipo"),
      },
      mensagem: {
        elemento: document.getElementById("campoMensagem"),
        erro: document.getElementById("erroMensagem"),
      },
    };

    function mostrarErro(campo, mensagem) {
      if (campos[campo].elemento) {
        campos[campo].elemento.classList.add("erro");
      }
      if (campos[campo].erro) {
        if (mensagem) campos[campo].erro.textContent = mensagem;
        campos[campo].erro.classList.add("visivel");
      }
    }

    function limparErro(campo) {
      if (campos[campo].elemento) {
        campos[campo].elemento.classList.remove("erro");
      }
      if (campos[campo].erro) {
        campos[campo].erro.classList.remove("visivel");
      }
    }

    function validarCampo(campo) {
      const elemento = campos[campo].elemento;
      if (!elemento) return true;
      const valor = elemento.value.trim();

      if (campo === "nome") {
        if (valor.length < 2) {
          mostrarErro("nome", "Indica o teu nome completo.");
          return false;
        }
      }

      if (campo === "telefone") {
        // Aceita formatos: +244 9XX XXX XXX, 9XX XXX XXX, 9XXXXXXXX
        const telefoneLimpo = valor.replace(/[\s\-\(\)]/g, "");
        if (!/^(\+244)?9\d{8}$/.test(telefoneLimpo)) {
          mostrarErro("telefone", "Indica um número válido (ex: 9XX XXX XXX).");
          return false;
        }
      }

      if (campo === "tipo") {
        if (!valor) {
          mostrarErro("tipo", "Selecciona o tipo de móvel.");
          return false;
        }
      }

      if (campo === "mensagem") {
        if (valor.length < 10) {
          mostrarErro("mensagem", "Escreve uma mensagem com mais detalhe.");
          return false;
        }
      }

      limparErro(campo);
      return true;
    }

    // Limpa o erro ao começar a escrever
    Object.keys(campos).forEach((campo) => {
      if (campos[campo].elemento) {
        campos[campo].elemento.addEventListener("input", () =>
          limparErro(campo),
        );
        campos[campo].elemento.addEventListener("change", () =>
          limparErro(campo),
        );
      }
    });

    formulario.addEventListener("submit", (e) => {
      e.preventDefault();

      let valido = true;
      Object.keys(campos).forEach((campo) => {
        if (!validarCampo(campo)) valido = false;
      });

      if (!valido) return;

      // Constrói a mensagem para WhatsApp
      const nome = campos.nome.elemento.value.trim();
      const telefone = campos.telefone.elemento.value.trim();
      const tipo = campos.tipo.elemento.value;
      const mensagem = campos.mensagem.elemento.value.trim();

      const mensagemWhatsApp =
        `*Novo Pedido de Orçamento — MG Mobiliário*%0A%0A` +
        `*Nome:* ${nome}%0A` +
        `*Telefone:* ${telefone}%0A` +
        `*Tipo de móvel:* ${tipo}%0A` +
        `*Mensagem:* ${mensagem}`;

      const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagemWhatsApp).replace(/%2520/g, "%20")}`;

      // Mostra mensagem de sucesso
      const sucesso = document.getElementById("formularioSucesso");
      if (sucesso) {
        sucesso.classList.add("visivel");
        sucesso.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Abre o WhatsApp após 1,5 segundos
      setTimeout(() => {
        window.open(urlWhatsApp, "_blank");
      }, 1500);

      // Limpa o formulário
      formulario.reset();
    });
  }

  /* ======================================================================
     8. SCROLL REVELA — animação de aparecimento ao scroll
     ====================================================================== */
  function inicializarScrollRevela() {
    const elementos = document.querySelectorAll(".revelar");
    if (!elementos.length) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    elementos.forEach((elemento) => observador.observe(elemento));
  }

  /* ======================================================================
     9. BOTÃO FLUTUANTE WHATSAPP — aparece após scroll
     ====================================================================== */
  function inicializarBotaoFlutuante() {
    const botao = document.getElementById("whatsappFlutuante");
    if (!botao) return;

    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        botao.classList.add("visivel");
      } else {
        botao.classList.remove("visivel");
      }
    });
  }

  /* ======================================================================
     10. SCROLL SUAVE — para links de âncora
     ====================================================================== */
  function inicializarScrollSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href === "#" || href.length < 2) return;

        const alvo = document.querySelector(href);
        if (!alvo) return;

        e.preventDefault();
        const offset = 80;
        const posicao =
          alvo.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({ top: posicao, behavior: "smooth" });
      });
    });
  }

  /* ======================================================================
     INICIALIZAÇÃO
     ====================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    inicializarMosaicoHero();
    inicializarCabecalho();
    inicializarMenuMobile();
    renderizarPortfolio();
    inicializarFiltros();
    inicializarLightbox();
    renderizarCarrossel();
    inicializarFormulario();
    inicializarScrollRevela();
    inicializarBotaoFlutuante();
    inicializarScrollSuave();
  });
})();
