const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
document.querySelector('.copy-button')?.addEventListener('click', async event => {
  const button = event.currentTarget; const status = document.querySelector('.copy-status');
  try { await navigator.clipboard.writeText(button.dataset.pix); status.textContent = 'Chave PIX copiada!'; }
  catch { status.textContent = 'Selecione e copie a chave PIX.'; }
  setTimeout(() => { status.textContent = ''; }, 3500);
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Carrossel da primeira ação do projeto, na comunidade Quilombo Gurgumba.
const actionCarousel = document.querySelector('.action-carousel');
if (actionCarousel) {
  const track = actionCarousel.querySelector('.action-carousel__track');
  const slides = Array.from(actionCarousel.querySelectorAll('.action-carousel__item'));
  const status = actionCarousel.querySelector('.action-carousel__status');
  let currentSlide = 0;

  const updateActionSlide = () => {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    status.textContent = `${currentSlide + 1} de ${slides.length}`;
  };

  actionCarousel.querySelectorAll('[data-action-direction]').forEach(button => {
    button.addEventListener('click', () => {
      const direction = button.dataset.actionDirection === 'next' ? 1 : -1;
      currentSlide = (currentSlide + direction + slides.length) % slides.length;
      updateActionSlide();
    });
  });

  updateActionSlide();
}

// Arquivos institucionais centralizados para facilitar futuras trocas de marca.
const brandAssets = {
  symbol: 'assets/logo-simbolo.png',
  full: 'assets/logo-com-nome.png',
  monochrome: 'assets/logo-monocromatico.jpeg'
};

function createBrandImage(source, label, className) {
  const image = document.createElement('img');
  image.src = source;
  image.alt = label;
  image.className = className;
  image.width = 1254;
  image.height = 1254;
  return image;
}

document.querySelector('.header .brand-mark')?.replaceWith(
  createBrandImage(brandAssets.symbol, '', 'brand-logo')
);
document.querySelector('footer .brand-mark')?.replaceWith(
  createBrandImage(brandAssets.symbol, 'Projeto Nossa Origem', 'footer-logo')
);
const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  heroArt.prepend(createBrandImage(brandAssets.symbol, '', 'hero-logo'));
}
document.querySelector('.hero-message')?.remove();

// Conteúdo institucional: mantenha aqui os textos que podem ser atualizados pela equipe.
const institutionalCopy = {
  hero: 'Somos estudantes universitários de Viçosa, Cajueiro e Chã Preta unidos para transformar solidariedade em ações concretas na nossa região.',
  about: [
    'O Projeto Nossa Origem foi idealizado por estudantes universitários de Viçosa, Cajueiro e Chã Preta, unidos pelo propósito de fazer a diferença na vida das pessoas da nossa região.',
    'O projeto nasceu do desejo de ajudar crianças e famílias da nossa comunidade, levando mais alegria, carinho e esperança a quem mais precisa.',
    'Promovemos arrecadações em datas como Natal, Páscoa, Dia das Mães e Dia dos Pais. Mais do que doações, buscamos espalhar afeto e fortalecer laços.'
  ],
  founders: 'Oito estudantes unidos por uma comunidade mais acolhedora.'
};

const heroDescription = document.querySelector('.hero-copy > p:not(.eyebrow)');
if (heroDescription) heroDescription.textContent = institutionalCopy.hero;

const aboutParagraphs = document.querySelectorAll('.about-copy p');
institutionalCopy.about.slice(0, 2).forEach((text, index) => {
  if (aboutParagraphs[index]) aboutParagraphs[index].textContent = text;
});
if (aboutParagraphs.length === 2) {
  const campaignParagraph = document.createElement('p');
  campaignParagraph.textContent = institutionalCopy.about[2];
  aboutParagraphs[1].after(campaignParagraph);
}

const foundersDescription = document.querySelector('.founders .section-intro > p:last-child');
if (foundersDescription) foundersDescription.textContent = institutionalCopy.founders;

const materialTitle = document.querySelector('.material-card h3');
const materialDescription = document.querySelector('.material-card > p:not(.card-label)');
if (materialTitle) materialTitle.textContent = 'Roupas, brinquedos e livros';
if (materialDescription) materialDescription.textContent = 'Você pode contribuir com roupas, brinquedos, livros, gibis e paradidáticos em boas condições.';

const collectionOptions = document.querySelectorAll('.material-card .collection');
if (collectionOptions[0]) {
  collectionOptions[0].querySelector('strong').textContent = 'Doações nos eventos';
  collectionOptions[0].querySelector('span').textContent = 'Recebemos doações em todos os eventos que realizamos. Acompanhe as próximas datas pelo Instagram.';
}
if (collectionOptions[1]) {
  collectionOptions[1].querySelector('strong').textContent = 'Doação combinada';
  collectionOptions[1].querySelector('span').textContent = 'Prefere outro momento? Envie uma mensagem pelo direct do Instagram para combinar sua doação.';
}

const qrPlaceholder = document.querySelector('.qr-placeholder');
if (qrPlaceholder) {
  const qrCode = document.createElement('img');
  qrCode.src = 'assets/qr-code-pix.png';
  qrCode.alt = 'QR Code PIX para doação ao Projeto Nossa Origem';
  qrCode.className = 'qr-code';
  qrCode.width = 1000;
  qrCode.height = 1000;
  qrPlaceholder.replaceWith(qrCode);
}

const pixCode = document.querySelector('.pix-details code');
if (pixCode) {
  const beneficiary = document.createElement('p');
  beneficiary.className = 'pix-beneficiary';
  beneficiary.innerHTML = '<strong>Beneficiário:</strong> Jader Araujo dos Santos<br><strong>Banco:</strong> Banco do Brasil';
  pixCode.after(beneficiary);
}
const pixNotice = document.querySelector('.fineprint');
if (pixNotice) pixNotice.textContent = 'Ao confirmar o pagamento, confira o nome do beneficiário e o banco informado acima.';

const founders = [
  {
    name: 'José Antônio Barbosa Macena',
    bio: 'Cajueirense. Cursando Administração na UNINASSAU.'
  },
  {
    name: 'Caio Vinícius Lopes Brandão',
    bio: 'Viçosense. Cursando Medicina na UFAL.'
  },
  {
    name: 'Eike Gabriel Mendes Oliveira',
    bio: 'Viçosense. Cursando Direito na UNEAL.'
  },
  {
    name: 'Jader Araújo dos Santos',
    bio: 'Viçosense. Cursando Física na UNEAL e Sistemas de Informação na Estácio.'
  },
  {
    name: 'Juan Pablo Toledo Mendes',
    bio: 'Viçosense. Cursando Engenharia Civil no CESMAC e atuando em projetos na G3 Engenharia Estrutural.'
  },
  {
    name: 'Cícero Fernandes de Melo Júnior',
    bio: 'Viçosense. Cursando Direito no CESMAC; estagia no Cartório Judicial de Viçosa e atua como técnico jurídico em escritório contábil.'
  },
  {
    name: 'Ryan Jonathan Correia da Silva',
    bio: 'Chã-pretense. Cursando Direito na UNEAL, agente de combate às endemias em Viçosa e mentor e professor do Curso Quest Aprovar.'
  },
  {
    name: 'Ulrik Johannes Teixeira Silva',
    bio: 'Viçosense. Cursando Ciências Contábeis na UFAL.'
  }
];

founders.sort((first, second) => first.name.localeCompare(second.name, 'pt-BR'));

const founderGrid = document.querySelector('.founder-grid');
const founderCards = Array.from(document.querySelectorAll('.founder-grid article'));
founders.forEach((founder, index) => {
  const card = founderCards[index];
  if (!card) return;
  const front = document.createElement('span');
  front.className = 'founder-card__face founder-card__front';
  const name = document.createElement('strong');
  name.className = 'founder-card__name';
  name.textContent = founder.name;
  const arrow = document.createElement('span');
  arrow.className = 'founder-card__arrow';
  arrow.setAttribute('aria-hidden', 'true');
  front.append(name, arrow);

  const back = document.createElement('span');
  back.className = 'founder-card__face founder-card__back';
  const biography = document.createElement('span');
  biography.className = 'founder-card__bio';
  biography.textContent = founder.bio;
  back.append(biography);

  card.replaceChildren(front, back);
  card.setAttribute('aria-label', `${founder.name}. Mostrar biografia`);
  founderGrid?.append(card);
});

founderCards.forEach(card => {
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-expanded', 'false');
  const toggleDescription = () => {
    const isOpen = card.classList.toggle('is-open');
    card.setAttribute('aria-expanded', String(isOpen));
    const memberName = card.querySelector('.founder-card__name')?.textContent;
    card.setAttribute('aria-label', `${memberName}. ${isOpen ? 'Ocultar' : 'Mostrar'} biografia`);
  };
  card.addEventListener('click', toggleDescription);
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleDescription();
    }
  });
});

const aboutTitle = document.querySelector('.about .section-intro h2');
if (aboutTitle) aboutTitle.innerHTML = 'Solidariedade que<br>cria <em>raízes.</em>';
document.querySelector('.about .pillars')?.remove();

const transparencyReceipts = [
  {
    file: 'brinquedos.jpeg',
    title: 'Brinquedos',
    description: 'Comprovante de brinquedos adquiridos para os kits da ação natalina.'
  },
  {
    file: 'pipocas.jpeg',
    title: 'Pipocas',
    description: 'Comprovante de pipocas destinadas aos kits da ação natalina.'
  },
  {
    file: 'combustivel.jpeg',
    title: 'Combustível',
    description: 'Comprovante da viagem de compras realizada pela equipe do projeto.'
  },
  {
    file: 'doces.jpeg',
    title: 'Doces',
    description: 'Comprovante de doces adquiridos para compor os kits da ação natalina.'
  },
  {
    file: 'doces-extras.jpg',
    title: 'Doces extras',
    description: 'Comprovante de doces extras adquiridos para distribuição no dia da ação.'
  },
  {
    file: 'embalagens-kits.jpeg',
    title: 'Embalagens e kits',
    description: 'Comprovante de embalagens e itens utilizados na organização dos kits.'
  }
];

const transparencySection = document.querySelector('.transparency');
if (transparencySection) {
  const receiptPanel = document.createElement('section');
  receiptPanel.className = 'receipt-panel';
  receiptPanel.setAttribute('aria-labelledby', 'receipts-title');
  receiptPanel.innerHTML = `
    <div class="receipt-panel__intro">
      <p class="eyebrow">Ação de Natal 2026</p>
      <h3 id="receipts-title">Compras para os kits</h3>
      <p>Em 15 de dezembro de 2026, cinco fundadores viajaram para realizar as compras da ação de doação de Natal, marcada para o dia 20.</p>
      <p class="receipt-panel__team">Participaram: Jader Araújo dos Santos, Caio Vinícius Lopes Brandão, Eike Gabriel Mendes Oliveira, Ulrik Johannes Teixeira Silva e José Antônio Barbosa Macena.</p>
    </div>
    <div class="receipt-carousel">
      <div class="receipt-carousel__viewport" aria-live="polite">
        <div class="receipt-carousel__track"></div>
      </div>
      <div class="receipt-carousel__controls">
        <button class="receipt-carousel__button" type="button" data-direction="previous" aria-label="Comprovante anterior">← <span>Anterior</span></button>
        <span class="receipt-carousel__status" aria-live="polite"></span>
        <button class="receipt-carousel__button" type="button" data-direction="next" aria-label="Próximo comprovante"><span>Próximo</span> →</button>
      </div>
    </div>`;

  const track = receiptPanel.querySelector('.receipt-carousel__track');
  const status = receiptPanel.querySelector('.receipt-carousel__status');
  transparencyReceipts.forEach((receipt, index) => {
    const item = document.createElement('figure');
    item.className = 'receipt-carousel__item';
    const image = document.createElement('img');
    image.src = `assets/${receipt.file}`;
    image.alt = `Comprovante: ${receipt.title}`;
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    const caption = document.createElement('figcaption');
    caption.innerHTML = `<strong>${receipt.title}</strong><span>${receipt.description}</span>`;
    item.append(image, caption);
    track.append(item);
  });

  let currentReceipt = 0;
  const updateReceipt = () => {
    track.style.transform = `translateX(-${currentReceipt * 100}%)`;
    status.textContent = `${currentReceipt + 1} de ${transparencyReceipts.length}`;
  };
  receiptPanel.querySelectorAll('[data-direction]').forEach(button => {
    button.addEventListener('click', () => {
      const direction = button.dataset.direction === 'next' ? 1 : -1;
      currentReceipt = (currentReceipt + direction + transparencyReceipts.length) % transparencyReceipts.length;
      updateReceipt();
    });
  });
  updateReceipt();
  transparencySection.append(receiptPanel);
}
