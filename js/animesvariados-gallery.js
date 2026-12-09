/**
 * SISTEMA ANIMES VARIADOS GALLERY - MOSTRUÁRIO DE IMAGENS
 * 
 * Baseado no template das páginas One Piece e Naruto
 * Adaptado especificamente para diversos animes
 */
class AnimesVariadosGallery {
    constructor() {
        // Lista de imagens dos Animes Variados
        this.images = [
            "/img/c683af8808_GK.jpg",
            "/img/42abc17bac_GK1.jpg",
            "/img/df97cc8854_GK2.jpg",
            "/img/3bb8757be1_GK3.jpg",
            "/img/84abf033ce_GK4.jpg",
            "/img/388ed7873f_GK5.jpg",
            "/img/2fe456111d_TB.jpg",
            "/img/b5c4820991_d-1.jpg",
            "/img/9558750343_d-2.jpg",
            "/img/e55d86354a_Hajime-1.jpg",
            "/img/4a39ad7253_Hajime-2.jpg",
            "/img/45009449a2_on-1.jpg",
            "/img/8f7170c309_on-2.jpg",
            "/img/5abbe4eeb3_SK8-1.jpg",
            "/img/ce631d9431_SK8-2.jpg",
            "/img/bcc6ff8c54_SK8-3.jpg",
            "/img/6667fff581_Baki.jpg",
            "/img/ff3207c0bf_Kuroko.jpg",
            "/img/7f78ba97e4_ynezuma.jpg",
            "/img/1f073adeb5_a-1.jpg",
            "/img/3fa6cf2cc6_a-2.jpg",
            "/img/4c95c255f8_a-3.jpg",
            "/img/89c404b984_a-4.jpg",
            "/img/2e787cb50a_a-5.jpg",
            "/img/252ed396c5_a-6.jpg",
            "/img/fa0f11b7d8_a-7.jpg",
            "/img/755a7972af_a-8.jpg",
            "/img/ea5c9d545d_a-9.jpg",
            "/img/028e50ef8c_a-10.jpg",
            "/img/e9df363b60_a-11.jpg",
            "/img/2c8f4086e7_a-12.jpg",
            "/img/4f2fa2eec8_a-13.jpg",
            "/img/ec36e0b00c_a-14.jpg",
            "/img/780ee54275_a-15.jpg",
            "/img/873be7bf19_a-16.jpg",
            "/img/24e3bab353_a-17.jpg",
            "/img/d38e3375b1_a-18.jpg",
            "/img/a1316fb70d_a-19.jpg",
            "/img/3e00f5413c_a-20.jpg",
            "/img/443f3b82a6_a-21.jpg",
            "/img/bafdcd4c6a_a-22.jpg",
            "/img/f066a84cbf_a-23.jpg",
            "/img/fbecc80ba1_a-24.jpg",
            "/img/f31915aeb1_a-25.jpg",
            "/img/dc3f8826e8_a-26.jpg",
            "/img/ff2ba7c975_a-27.jpg",
            "/img/fc569eb4b8_a-28.jpg",
            "/img/88d7e0388b_a-29.jpg",
            "/img/03b4b2b0e7_a-30.jpg",
            "/img/d1703f2533_a-31.jpg",
            "/img/f33ae0459f_a-32.jpg",
            "/img/cbeb29d586_a-33.jpg",
            "/img/ab31382a1b_a-34.jpg",
            "/img/4db2984dfb_a-35.jpg",
            "/img/251adf3088_a-37.jpg",
            "/img/109ef518e7_a-38.jpg",
            "/img/563023b672_a-39.jpg",
            "/img/522932f855_a-40.jpg",
            "/img/cafe451763_a-41.jpg",
            "/img/3484c2343d_a-42.jpg",
            "/img/814470cd09_a-43.jpg",
            "/img/6169d85472_a-44.jpg",
            "/img/a26893a9ce_a-45.jpg",
            "/img/ecf28e2432_a-46.jpg",
            "/img/f1d9f0dfa4_a-47.jpg",
            "/img/bb095701e7_a-48.jpg",
            "/img/8c6d02b0db_a-49.jpg",
            "/img/98de16860e_a-50.jpg",
            "/img/9c84563343_a-51.jpg",
            "/img/904b9d958b_a-52.jpg",
            "/img/d40781e8db_a-53.jpg",
            "/img/6f3393d2b5_a-54.jpg",
            "/img/f41314001e_a-55.jpg",
            "/img/2bfd02462f_a-56.jpg",
            "/img/2c34f07b96_a-57.jpg",
            "/img/76a4aa1a11_a-58.jpg",
            "/img/4962bffb01_a-59.jpg",
            "/img/828af564e0_a-60.jpg",
            "/img/9b613ec33b_a-61.jpg",
            "/img/54a20b89fb_a-62.jpg",
            "/img/8fa593b415_a-63.jpg",
            "/img/da60cd0ccc_a-64.jpg",
            "/img/49297155a0_a-65.jpg",
            "/img/51640f856f_a-66.jpg",
            "/img/e7d63082af_a-67.jpg",
            "/img/ada0e6b21b_a-68.jpg",
            "/img/2f53b85a87_a-69.jpg",
            "/img/3bcf77401e_a-70.jpg",
            "/img/f64463ad6a_a-71.jpg",
            "/img/556caba3fd_a-72.jpg",
            "/img/88fc32c9c5_a-73.jpg",
            "/img/bb19a60911_a-74.jpg",
            "/img/7cd88e6ba2_a-75.jpg",
            "/img/455d902ae8_a-76.jpg",
            "/img/a0f0a894d1_a-77.jpg",
            "/img/95c5976513_a-78.jpg",
            "/img/61e4327115_a-79.jpg",
            "/img/1c96f1bfbb_a-80.jpg",
            "/img/5277351d77_a-81.jpg",
            "/img/7df8e27eb2_a-82.jpg",
            "/img/2cb0831b9b_a-83.jpg",
            "/img/005328c7b3_a-84.jpg",
            "/img/b51c07ea8e_a-85.jpg",
            "/img/1474ab543a_a-86.jpg",
            "/img/ea7bb98a91_a-87.jpg",
            "/img/3785d07990_a-88.jpg",
            "/img/640ca53f21_a-89.jpg",
            "/img/666e8278fc_a-90.jpg",
            "/img/d0a24f422f_a-91.jpg",
            "/img/fd35e869e1_a-92.jpg",
            "/img/764ad2a9dc_a-93.jpg",
            "/img/478ae91dd1_a-94.jpg",
            "/img/5a97722a8b_a-95.jpg",
            "/img/8a80b9006d_a-96.jpg",
            "/img/70536965a6_a-97.jpg",
            "/img/79290740a8_a-98.jpg",
            "/img/04fb24c8b9_a-99.jpg",
            "/img/75980777bf_a-100.jpg",
            "/img/da1060bc6c_a-101.jpg",
            "/img/c3f4ec2f91_a-102.jpg",
            "/img/47787652fb_a-103.jpg",
            "/img/e64f8cee72_a-104.jpg",
            "/img/f5db3a407a_a-105.jpg",
            "/img/c9f28e4730_a-106.jpg",
            "/img/5c2efea668_a-107.jpg",
            "/img/4e190a79b4_a-108.jpg",
            "/img/38610f17ad_a-109.jpg",
            "/img/4415b923ad_a-110.jpg",
            "/img/28264f3095_a-111.jpg",
            "/img/62cfea2269_a-112.jpg",
            "/img/13f849e211_a-113.jpg",
            "/img/f1702fb0fd_a-114.jpg",
            "/img/3cd2cb170b_a-115.jpg",
            "/img/257bdee8f2_a-116.jpg",
            "/img/30b8c48c7c_a-117.jpg",
            "/img/efa6707075_a-118.jpg",
            "/img/26d4737b96_a-119.jpg",
            "/img/0e8d182b81_a-120.jpg",
            "/img/e36ba5b6d5_a-121.jpg"
        ];

        // Configurações da gallery
        this.imageCache = new Map();
        this.preloadedImages = new Set();
        
        // Elementos DOM
        this.galleryGrid = document.getElementById('galleryGrid');

        // Verificação se estamos na página correta
        if (!this.galleryGrid) {
            console.log('Grid da gallery não encontrado - não inicializando AnimesVariadosGallery');
            return;
        }

        this.init();
    }

    /**
     * INICIALIZAÇÃO DA GALLERY
     */
    init() {
        console.log('Inicializando AnimesVariadosGallery...');
        
        // Gera o grid de imagens
        this.createGalleryItems();
        
        // Inicializa pop-up de visualização de imagens
        setTimeout(() => {
            this.imagePopup = new ImagePopup();
        }, 500);
        
        // Inicia carregamento das demais imagens em background
        this.startBackgroundPreload();
        
        console.log('AnimesVariadosGallery inicializada com sucesso!');
    }

    /**
     * PRÉ-CARREGAMENTO DE IMAGEM INDIVIDUAL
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
     */
    createGalleryItems() {
        this.images.forEach((imgSrc, index) => {
            // Card individual da imagem
            const galleryItem = document.createElement('div');
            galleryItem.className = 'onepiece-gallery-item';
            galleryItem.dataset.index = index;
            
            // Elemento da imagem
            const img = document.createElement('img');
            img.src = imgSrc;
            img.loading = "lazy";
            img.alt = `Animes Variados - Placa decorativa ${index + 1}`;
            
            // Botão "Quero Esta" individual
            const button = document.createElement('button');
            button.className = 'onepiece-gallery-btn';
            button.textContent = '💬 Quero Esta';
            button.dataset.imageUrl = imgSrc;
            button.dataset.imageIndex = index + 1;
            
            // Evento do botão individual
            button.addEventListener('click', () => {
                this.sendWhatsAppMessage(imgSrc, index + 1);
            });
            
            // Montagem do card
            galleryItem.appendChild(img);
            galleryItem.appendChild(button);
            
            // Adiciona ao grid
            this.galleryGrid.appendChild(galleryItem);
        });
    }

    /**
     * ENVIO DE MENSAGEM WHATSAPP
     */
    async sendWhatsAppMessage(imageUrl, imageNumber) {
        // WhatsApp Click-to-Chat não anexa fotos. Tente compartilhar o arquivo
        // original com a legenda; navegadores compatíveis mostram o seletor de apps.
        const message = `Olá! Quero esta placa dos Animes Variados (#${imageNumber})`;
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
 * Template reutilizável para todas as páginas de gallery
 */
class ImagePopup {
    constructor() {
        // Elementos DOM
        this.imagePopup = document.getElementById('imagePopup');
        this.closeImagePopup = document.getElementById('closeImagePopup');
        this.popupImage = document.getElementById('popupImage');
        
        // Verificação dos elementos
        if (!this.imagePopup || !this.closeImagePopup || !this.popupImage) {
            console.log('Elementos do pop-up de imagem não encontrados - não inicializando');
            return;
        }
        
        this.init();
    }
    
    /**
     * INICIALIZAÇÃO DO POP-UP DE IMAGEM
     */
    init() {
        console.log('Inicializando ImagePopup...');
        
        // Configura event listeners
        this.setupEventListeners();
        this.setupImageClickListeners();
        
        console.log('ImagePopup inicializado com sucesso!');
    }
    
    /**
     * CONFIGURAÇÃO DOS EVENT LISTENERS DO POP-UP
     */
    setupEventListeners() {
        // Fechar com botão X
        this.closeImagePopup.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.closePopup();
        });
        
        // Touch events para mobile
        this.closeImagePopup.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.closePopup();
        });
        
        // Fechar clicando no overlay
        this.imagePopup.addEventListener('click', (e) => {
            if (e.target === this.imagePopup) {
                this.closePopup();
            }
        });
        
        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.imagePopup.classList.contains('active')) {
                this.closePopup();
            }
        });
        
        // Previne fechamento ao clicar na imagem
        this.popupImage.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        this.popupImage.addEventListener('touchend', (e) => {
            e.stopPropagation();
        });
    }
    
    /**
     * CONFIGURAÇÃO DOS CLIQUES NAS IMAGENS DA GALLERY
     */
    setupImageClickListeners() {
        setTimeout(() => {
            const galleryImages = document.querySelectorAll('.onepiece-gallery-item img');
            
            console.log(`Configurando cliques para ${galleryImages.length} imagens`);
            
            galleryImages.forEach((img, index) => {
                // Variáveis para controle de toque
                let touchStartY = 0;
                let touchStartX = 0;
                let touchStartTime = 0;
                let hasMoved = false;
                
                // Detectar início do toque
                const touchStartHandler = (e) => {
                    touchStartY = e.touches[0].clientY;
                    touchStartX = e.touches[0].clientX;
                    touchStartTime = Date.now();
                    hasMoved = false;
                };
                
                // Detectar movimento do toque
                const touchMoveHandler = (e) => {
                    if (!e.touches[0]) return;
                    
                    const currentY = e.touches[0].clientY;
                    const currentX = e.touches[0].clientX;
                    const deltaY = Math.abs(currentY - touchStartY);
                    const deltaX = Math.abs(currentX - touchStartX);
                    
                    if (deltaY > 10 || deltaX > 10) {
                        hasMoved = true;
                    }
                };
                
                // Handler para clique desktop
                const clickHandler = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.openPopup(img.src, img.alt);
                };
                
                // Handler para toque mobile
                const touchHandler = (e) => {
                    const touchEndTime = Date.now();
                    const touchDuration = touchEndTime - touchStartTime;
                    
                    if (!hasMoved && touchDuration < 500 && touchDuration > 50) {
                        e.preventDefault();
                        e.stopPropagation();
                        this.openPopup(img.src, img.alt);
                    }
                };
                
                // Adiciona event listeners
                img.addEventListener('click', clickHandler);
                img.addEventListener('touchstart', touchStartHandler, { passive: true });
                img.addEventListener('touchmove', touchMoveHandler, { passive: true });
                img.addEventListener('touchend', touchHandler, { passive: false });
                
                // Acessibilidade
                img.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.openPopup(img.src, img.alt);
                    }
                });
                
                img.setAttribute('tabindex', '0');
                img.style.cursor = 'pointer';
                img.style.touchAction = 'manipulation';
                img.style.userSelect = 'none';
                img.style.webkitUserSelect = 'none';
            });
        }, 500);
    }
    
    /**
     * ABERTURA DO POP-UP
     */
    openPopup(imageSrc, imageAlt) {
        console.log('Abrindo pop-up de imagem:', imageSrc);
        
        this.popupImage.src = imageSrc;
        this.popupImage.alt = imageAlt || 'Visualização da imagem';
        
        this.imagePopup.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            this.closeImagePopup.focus();
        }, 100);
    }
    
    /**
     * FECHAMENTO DO POP-UP
     */
    closePopup() {
        console.log('Fechando pop-up de imagem...');
        
        this.imagePopup.classList.remove('active');
        
        setTimeout(() => {
            this.popupImage.src = '';
            this.popupImage.alt = '';
        }, 300);
        
        document.body.style.overflow = '';
    }
}

/**
 * INICIALIZAÇÃO AUTOMÁTICA DOS ANIMES VARIADOS
 */
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('galleryGrid') && window.location.pathname.includes('animesvariados.html')) {
        console.log('Página de gallery Animes Variados detectada - inicializando...');
        const animesvariadosGallery = new AnimesVariadosGallery();
    }
});

