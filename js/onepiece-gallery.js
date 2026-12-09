/**
 * SISTEMA ONE PIECE GALLERY - MOSTRUÁRIO DE IMAGENS
 * 
 * COMO ADAPTAR PARA OUTROS ANIMES:
 * 1. Alterar o array 'this.images' com as URLs das imagens do novo anime
 * 2. Modificar as mensagens do WhatsApp (método setupEventListeners)
 * 3. Personalizar cores no CSS (variáveis CSS ou classes específicas)
 * 4. Ajustar textos e emojis no HTML conforme o tema do anime
 * 5. Renomear a classe e IDs se necessário (ex: NarutoGallery, DragonBallGallery)
 */
class OnePieceGallery {
    constructor() {
        // ALTERAR: Lista de imagens do anime específico
        // Para adaptar: Substituir todas as URLs pelas imagens do novo anime
        this.images = [
            "/img/f92c5787fb_OP-1.jpg",
            "/img/a061a81a17_OP-2.jpg",
            "/img/0b7be0c682_OP-3.jpg",
            "/img/4e7eead62b_OP-4.jpg",
            "/img/1e0a68de2d_OP-64.jpg",
            "/img/ab25b43af4_OP-61.jpg",
            "/img/2678743324_OP-62.jpg",
            "/img/6d0f2eb18a_OP-5.jpg",
            "/img/852cf822ee_OP-6.jpg",
            "/img/7030703576_OP-7.jpg",
            "/img/40311fbd71_OP-8.jpg",
            "/img/bb4cd1bde0_OP-9.jpg",
            "/img/5385112bb4_OP-10.jpg",
            "/img/833937362b_OP-11.jpg",
            "/img/c37c946a95_OP-12.jpg",
            "/img/b31e79caf4_OP-13.jpg",
            "/img/415dd17c0f_OP-14.jpg",
            "/img/40dba69c88_OP-15.jpg",
            "/img/a15d6a6e4c_OP-16.jpg",
            "/img/b7e1128dee_OP-17.jpg",
            "/img/370388cb27_OP-18.jpg",
            "/img/b88d481655_OP-19.jpg",
            "/img/d4faa132ec_OP-20.jpg",
            "/img/4065c839c2_OP-21.jpg",
            "/img/80d66ba850_OP-22.jpg",
            "/img/9bfccb0cd4_OP-23.jpg",
            "/img/acea2b8e43_OP-24.jpg",
            "/img/33a9b940f2_OP-25.jpg",
            "/img/cd6c31e346_OP-26.jpg",
            "/img/9d2f40de0d_OP-27.jpg",
            "/img/aaa1e40b2e_OP-28.jpg",
            "/img/8d35b9dfa3_OP-29.jpg",
            "/img/81efb504d0_OP-30.jpg",
            "/img/a7d0efdaa7_OP-31.jpg",
            "/img/1fdcdd170e_OP-32.jpg",
            "/img/cc2030ff7b_OP-33.jpg",
            "/img/4bec57c0b7_OP-34.jpg",
            "/img/4928f1adc2_OP-35.jpg",
            "/img/3037f3f2a7_OP-36.jpg",
            "/img/0c0751edb0_OP-37.jpg",
            "/img/2eb4edfd85_OP-38.jpg",
            "/img/c390c6cec0_OP-39.jpg",
            "/img/e0f575af24_OP-40.jpg",
            "/img/b1b5d0acc8_OP-41.jpg",
            "/img/c8b7849264_OP-42.jpg",
            "/img/610a1ccbf8_OP-43.jpg",
            "/img/fd110da5cc_OP-45.jpg",
            "/img/bf964d28ea_OP-46.jpg",
            "/img/53526188a1_OP-47.jpg",
            "/img/c3ce23ed0c_OP-48.jpg",
            "/img/f280f194bb_OP-49.jpg",
            "/img/482c506f1a_OP-50.jpg",
            "/img/5991996f26_OP-51.jpg",
            "/img/ceacc9d481_OP-52.jpg",
            "/img/92df565b63_OP-53.jpg",
            "/img/07ba366e03_OP-54.jpg",
            "/img/f208ef923f_OP-55.jpg",
            "/img/29c12b0340_OP-56.jpg",
            "/img/cde7bd70fc_OP-57.jpg"
        ];

        // Configurações da gallery
        this.imageCache = new Map();
        this.preloadedImages = new Set();
        
        // IMPORTANTE: Elementos DOM - verificar se existem na página
        this.galleryGrid = document.getElementById('galleryGrid');

        // VERIFICAÇÃO: Confirma se estamos na página One Piece
        if (!this.galleryGrid) {
            console.log('Grid da gallery não encontrado - não inicializando OnePieceGallery');
            return;
        }

        this.init();
    }

    /**
     * INICIALIZAÇÃO DA GALLERY
     * Método principal que cria o mostruário de imagens
     */
    init() {
        console.log('Inicializando OnePieceGallery...');
        
        // CRIAÇÃO: Gera o grid de imagens
        this.createGalleryItems();
        
        // INICIALIZAÇÃO: Pop-up de visualização de imagens
        // IMPORTANTE: Deve ser inicializado APÓS criar as imagens
        setTimeout(() => {
            this.imagePopup = new ImagePopup();
        }, 500);
        
        // OTIMIZAÇÃO: Inicia carregamento das demais imagens em background
        this.startBackgroundPreload();
        
        console.log('OnePieceGallery inicializada com sucesso!');
    }

    /**
     * PRÉ-CARREGAMENTO DE IMAGEM INDIVIDUAL
     * @param {string} src - URL da imagem a ser carregada
     * @returns {Promise} - Promise que resolve quando a imagem carrega
     */
    preloadImage(src) {
        return new Promise((resolve, reject) => {
            if (this.imageCache.has(src)) {
                resolve(this.imageCache.get(src));
                return;
            }

            const img = new Image();
            img.onload = () => {
                this.imageCache.set(src, img);
                this.preloadedImages.add(src);
                resolve(img);
            };
            img.onerror = reject;
            img.src = src;
        });
    }

    /**
     * PRÉ-CARREGAMENTO EM BACKGROUND
     * Carrega todas as imagens em background para melhor performance
     */
    startBackgroundPreload() {
        // Desktop/tablet: rely on native lazy-loading instead of downloading every gallery image at once.
        if (window.matchMedia("(min-width: 769px)").matches) return;
        setTimeout(() => {
            this.images.forEach((src, index) => {
                if (!this.preloadedImages.has(src)) {
                    setTimeout(() => {
                        this.preloadImage(src);
                    }, index * 100);
                }
            });
        }, 1000);
    }

    /**
     * CRIAÇÃO DOS ITENS DA GALLERY
     * Gera dinamicamente os cards de cada imagem com botão individual
     */
    createGalleryItems() {
        this.images.forEach((imgSrc, index) => {
            // CRIAÇÃO: Card individual da imagem
            const galleryItem = document.createElement('div');
            galleryItem.className = 'onepiece-gallery-item';
            galleryItem.dataset.index = index;
            
            // CRIAÇÃO: Elemento da imagem
            const img = document.createElement('img');
            img.src = imgSrc;
            img.loading = "lazy";
            img.alt = `One Piece - Placa decorativa ${index + 1}`;
            
            // CRIAÇÃO: Botão "Quero Esta" individual
            const button = document.createElement('button');
            button.className = 'onepiece-gallery-btn';
            button.textContent = '💬 Quero Esta';
            button.dataset.imageUrl = imgSrc;
            button.dataset.imageIndex = index + 1;
            
            // EVENTO: Clique no botão individual
            button.addEventListener('click', () => {
                this.sendWhatsAppMessage(imgSrc, index + 1);
            });
            
            // MONTAGEM: Adiciona imagem e botão ao card
            galleryItem.appendChild(img);
            galleryItem.appendChild(button);
            
            // MONTAGEM: Adiciona card ao grid
            this.galleryGrid.appendChild(galleryItem);
        });
    }

    /**
     * ENVIO DE MENSAGEM WHATSAPP
     * Abre WhatsApp com mensagem personalizada da imagem escolhida
     * @param {string} imageUrl - URL da imagem escolhida
     * @param {number} imageNumber - Número da imagem para referência
     */
    async sendWhatsAppMessage(imageUrl, imageNumber) {
        // WhatsApp Click-to-Chat não anexa fotos. Tente compartilhar o arquivo
        // original com a legenda; navegadores compatíveis mostram o seletor de apps.
        const message = `Olá! Quero esta placa do One Piece (#${imageNumber})`;
        const imageHref = new URL(imageUrl, document.baseURI).href;

        try {
            const response = await fetch(imageHref, { cache: 'force-cache' });
            if (!response.ok) throw new Error(`Falha ao carregar imagem: ${response.status}`);
            const blob = await response.blob();
            const extension = (imageHref.split('?')[0].match(/\.(jpe?g|png|webp|gif|avif)$/i) || [])[1] || 'jpg';
            const mimeType = blob.type || (extension.toLowerCase() === 'jpg' ? 'image/jpeg' : `image/${extension.toLowerCase()}`);
            const file = new File([blob], `OtakuCity-placa-${imageNumber}.${extension}`, { type: mimeType });

            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], text: message });
                return;
            }
        } catch (error) {
            if (error && error.name === 'AbortError') return; // Usuário cancelou o compartilhamento.
            console.warn('Compartilhamento da foto não disponível neste navegador:', error);
        }

        // Fallback: abre a conversa com a legenda e a foto em outra aba para anexar.
        // Um link wa.me não consegue anexar arquivos automaticamente.
        window.open(`https://wa.me/5511958588616?text=${encodeURIComponent(message)}`, '_blank');
        window.open(imageHref, '_blank');
    }
}

/**
 * SISTEMA DE POP-UP PARA VISUALIZAÇÃO DE IMAGENS
 * 
 * TEMPLATE REUTILIZÁVEL - Como adaptar para outros animes:
 * 1. Copiar toda esta classe para o novo arquivo JS
 * 2. Renomear a classe se necessário (ex: NarutoImagePopup, DragonBallImagePopup)
 * 3. Verificar se os IDs dos elementos HTML estão corretos
 * 4. Manter a mesma estrutura HTML do pop-up
 * 5. Personalizar animações ou estilos se necessário
 */
class ImagePopup {
    constructor() {
        // ELEMENTOS DOM - Verificar se existem na página
        this.imagePopup = document.getElementById('imagePopup');
        this.closeImagePopup = document.getElementById('closeImagePopup');
        this.popupImage = document.getElementById('popupImage');
        
        // VERIFICAÇÃO: Confirma se os elementos existem antes de inicializar
        if (!this.imagePopup || !this.closeImagePopup || !this.popupImage) {
            console.log('Elementos do pop-up de imagem não encontrados - não inicializando');
            return;
        }
        
        this.init();
    }
    
    /**
     * INICIALIZAÇÃO DO POP-UP DE IMAGEM
     * Configura todos os event listeners necessários
     */
    init() {
        console.log('Inicializando ImagePopup...');
        
        // CONFIGURAÇÃO: Event listeners para controles do pop-up
        this.setupEventListeners();
        
        // CONFIGURAÇÃO: Event listeners para as imagens da gallery
        this.setupImageClickListeners();
        
        console.log('ImagePopup inicializado com sucesso!');
    }
    
    /**
     * CONFIGURAÇÃO DOS EVENT LISTENERS DO POP-UP
     * Gerencia abertura, fechamento e navegação
     * MOBILE FIRST: Otimizado para touch e gestos
     */
    setupEventListeners() {
        // FECHAR: Botão X do pop-up
        this.closeImagePopup.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão fechar imagem clicado');
            this.closePopup();
        });
        
        // MOBILE: Touch events para melhor responsividade
        this.closeImagePopup.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Botão fechar imagem tocado (touch)');
            this.closePopup();
        });
        
        // FECHAR: Clique no overlay (fundo escuro)
        this.imagePopup.addEventListener('click', (e) => {
            // IMPORTANTE: Só fecha se clicar no overlay, não na imagem
            if (e.target === this.imagePopup) {
                console.log('Clicou no overlay - fechando pop-up de imagem');
                this.closePopup();
            }
        });
        
        // FECHAR: Tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.imagePopup.classList.contains('active')) {
                console.log('ESC pressionado - fechando pop-up de imagem');
                this.closePopup();
            }
        });
        
        // PREVENÇÃO: Impede que cliques na imagem fechem o pop-up
        this.popupImage.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // MOBILE: Impede que toques na imagem fechem o pop-up
        this.popupImage.addEventListener('touchend', (e) => {
            e.stopPropagation();
        });
    }
    
    /**
     * CONFIGURAÇÃO DOS CLIQUES NAS IMAGENS DA GALLERY
     * Adiciona event listener para todas as imagens da gallery
     * IMPORTANTE: Este método deve ser chamado APÓS as imagens serem criadas
     */
    setupImageClickListeners() {
        // DELAY: Aguarda as imagens serem criadas pela OnePieceGallery
        setTimeout(() => {
            const galleryImages = document.querySelectorAll('.onepiece-gallery-item img');
            
            console.log(`Configurando cliques para ${galleryImages.length} imagens`);
            
            // CONFIGURAÇÃO: Adiciona event listener para cada imagem
            galleryImages.forEach((img, index) => {
                // REMOVE listeners existentes para evitar duplicação
                img.removeEventListener('click', this.handleImageClick);
                img.removeEventListener('touchend', this.handleImageTouch);
                
                // VARIÁVEIS PARA CONTROLE DE TOQUE
                let touchStartY = 0;
                let touchStartX = 0;
                let touchStartTime = 0;
                let hasMoved = false;
                
                // FUNÇÃO PARA DETECTAR INÍCIO DO TOQUE
                const touchStartHandler = (e) => {
                    touchStartY = e.touches[0].clientY;
                    touchStartX = e.touches[0].clientX;
                    touchStartTime = Date.now();
                    hasMoved = false;
                };
                
                // FUNÇÃO PARA DETECTAR MOVIMENTO DO TOQUE
                const touchMoveHandler = (e) => {
                    if (!e.touches[0]) return;
                    
                    const currentY = e.touches[0].clientY;
                    const currentX = e.touches[0].clientX;
                    const deltaY = Math.abs(currentY - touchStartY);
                    const deltaX = Math.abs(currentX - touchStartX);
                    
                    // CONSIDERA MOVIMENTO SE DESLOCOU MAIS DE 10px
                    if (deltaY > 10 || deltaX > 10) {
                        hasMoved = true;
                    }
                };
                
                // CRIA funções bound para poder remover depois
                const clickHandler = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log(`Imagem ${index + 1} clicada - abrindo pop-up`);
                    this.openPopup(img.src, img.alt);
                };
                
                const touchHandler = (e) => {
                    const touchEndTime = Date.now();
                    const touchDuration = touchEndTime - touchStartTime;
                    
                    // SÓ ABRE O POPUP SE:
                    // 1. Não houve movimento significativo (não é scroll)
                    // 2. O toque durou menos de 500ms (não é long press)
                    // 3. O toque durou mais de 50ms (não é acidental)
                    if (!hasMoved && touchDuration < 500 && touchDuration > 50) {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log(`Imagem ${index + 1} tocada intencionalmente - abrindo pop-up`);
                        this.openPopup(img.src, img.alt);
                    } else {
                        console.log(`Toque ignorado - movimento: ${hasMoved}, duração: ${touchDuration}ms`);
                    }
                };
                
                // ADICIONA os event listeners para DESKTOP
                img.addEventListener('click', clickHandler);
                
                // ADICIONA os event listeners para MOBILE com controle de movimento
                img.addEventListener('touchstart', touchStartHandler, { passive: true });
                img.addEventListener('touchmove', touchMoveHandler, { passive: true });
                img.addEventListener('touchend', touchHandler, { passive: false });
                
                // ACESSIBILIDADE: Permite abrir com Enter/Space
                img.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        console.log(`Imagem ${index + 1} ativada via teclado`);
                        this.openPopup(img.src, img.alt);
                    }
                });
                
                // ACESSIBILIDADE: Torna as imagens focáveis
                img.setAttribute('tabindex', '0');
                img.style.cursor = 'pointer';
                
                // MELHORA A EXPERIÊNCIA TOUCH
                img.style.touchAction = 'manipulation';
                img.style.userSelect = 'none';
                img.style.webkitUserSelect = 'none';
            });
        }, 500); // Reduzido para 500ms para resposta mais rápida
    }
    
    /**
     * ABERTURA DO POP-UP
     * @param {string} imageSrc - URL da imagem a ser exibida
     * @param {string} imageAlt - Texto alternativo da imagem
     */
    openPopup(imageSrc, imageAlt) {
        console.log('Abrindo pop-up de imagem:', imageSrc);
        
        // CONFIGURAÇÃO: Define a imagem no pop-up
        this.popupImage.src = imageSrc;
        this.popupImage.alt = imageAlt || 'Visualização da imagem';
        
        // EXIBIÇÃO: Mostra o pop-up com animação
        this.imagePopup.classList.add('active');
        
        // BLOQUEIO: Impede scroll da página de fundo
        document.body.style.overflow = 'hidden';
        
        // FOCO: Move foco para o botão fechar (acessibilidade)
        setTimeout(() => {
            this.closeImagePopup.focus();
        }, 100);
        
        console.log('Pop-up de imagem aberto!');
    }
    
    /**
     * FECHAMENTO DO POP-UP
     * Remove a imagem e oculta o pop-up
     */
    closePopup() {
        console.log('Fechando pop-up de imagem...');
        
        // OCULTAÇÃO: Remove classe ativa com animação
        this.imagePopup.classList.remove('active');
        
        // LIMPEZA: Remove a imagem após a animação
        setTimeout(() => {
            this.popupImage.src = '';
            this.popupImage.alt = '';
        }, 300);
        
        // RESTAURAÇÃO: Permite scroll da página novamente
        document.body.style.overflow = '';
        
        console.log('Pop-up de imagem fechado!');
    }
}

/**
 * INICIALIZAÇÃO AUTOMÁTICA DO ONE PIECE
 * Detecta se estamos na página correta e inicializa a gallery
 */
document.addEventListener('DOMContentLoaded', () => {
    // DETECÇÃO: Verifica se estamos especificamente na página One Piece
    if (document.getElementById('galleryGrid') && window.location.pathname.includes('onepiece.html')) {
        console.log('Página de gallery One Piece detectada - inicializando...');
        // INICIALIZAÇÃO: Cria nova instância da gallery One Piece
        const onePieceGallery = new OnePieceGallery();
    }
});
