/**
 * SISTEMA NARUTO GALLERY - MOSTRUÁRIO DE IMAGENS
 * 
 * COMO ADAPTAR PARA OUTROS ANIMES:
 * 1. Copiar este arquivo e renomear (ex: dragon-ball-gallery.js)
 * 2. Alterar o array 'this.images' com as URLs das imagens do novo anime
 * 3. Renomear a classe (ex: DragonBallGallery, AttackOnTitanGallery)
 * 4. Modificar as mensagens do WhatsApp (método sendWhatsAppMessage)
 * 5. Atualizar os console.log com o nome do novo anime
 * 6. Incluir o novo arquivo JS na página HTML
 * 7. Personalizar cores no CSS se necessário (variáveis CSS ou classes específicas)
 */
class NarutoGallery {
    constructor() {
        // ALTERAR: Lista de imagens do anime específico
        // Para adaptar: Substituir todas as URLs pelas imagens do novo anime
        this.images = [
            "/img/4b08a24af5_N-52.jpg",
            "/img/d5a6765a19_N-51.jpg",
            "/img/3b0adfb914_Naruto-0060-N-61.jpg",
            "/img/b8c7a27b70_N-1.jpg",
            "/img/d01b176ba8_N-2.jpg",
            "/img/d16e8ecc1c_N-3.jpg",
            "/img/3d8ebcd346_N-4.jpg",
            "/img/2e9a9f8bd7_N-5.jpg",
            /**"/img/bc4ebc0952_N-6.jpg"*/,
            "/img/e091669e77_N-7.jpg",
            "/img/18eb71d254_N-8.jpg",
            "/img/8da568ac65_N-9.jpg",
            "/img/a147f5b090_N-10.jpg",
            "/img/ba04c5061a_N-11.jpg",
            "/img/ebe56300cb_N-12.jpg",
            "/img/e846dd2119_N-13.jpg",
            "/img/7169c3ed21_N-14.jpg",
            "/img/af117e0871_N-15.jpg",
            "/img/ae48f342dd_N-16.jpg",
            "/img/bb420374bb_N-17.jpg",
            "/img/d38a273027_N-18.jpg",
            "/img/274a5b2b87_N-19.jpg",
            "/img/28ea8dfb43_N-20.jpg",
            "/img/2886f63474_N-21.jpg",
            "/img/c091df4a97_N-22.jpg",
            "/img/a3e972c8d5_N-23.jpg",
            "/img/bdc23e89f4_N-24.jpg",
            "/img/bdd01fe3f9_N-25.jpg",
            "/img/7b6511d1aa_N-26.jpg",
            "/img/9a53f817e1_N-27.jpg",
            "/img/1cbcea87a6_N-28.jpg",
            "/img/8c21e0b501_N-29.jpg",
            "/img/4923537b5a_N-30.jpg",
            "/img/10b5daabaf_N-31.jpg",
            "/img/fa8cd433a6_N-32.jpg",
            "/img/4d982c1a49_N-33.jpg",
            "/img/295c461308_N-34.jpg",
            "/img/37d1e9ab39_N-35.jpg",
            "/img/04b74d11ad_N-36.jpg",
            "/img/65fb254f2f_N-37.jpg",
            "/img/fb8a9eda4e_N-38.jpg",
            "/img/1fb64fcb3b_N-39.jpg",
            "/img/cbfa09a91d_N-40.jpg",
            "/img/59791f8f44_N-41.jpg",
            "/img/7b6f267644_N-42.jpg",
            "/img/549147f9cd_N-43.jpg",
            "/img/562f265184_N-44.jpg",
            "/img/aaa47a86d5_N-45.jpg",
            "/img/e2b7c10132_N-46.jpg",
            "/img/c381e785ca_N-47.jpg",
            "/img/05d5024113_N-48.jpg",
            "/img/7ae6a25160_N-49.jpg",
            "/img/fcde1a5aa7_N-50.jpg",            
            "/img/8498c71300_N-53.jpg",
            "/img/41f94c0413_N-54.jpg",
            "/img/01383316e7_N-55.jpg",
            "/img/12ec56c29d_N-56.jpg",
            "/img/139c772c42_N-57.jpg",
            "/img/fdad238e4b_Naruto-0057-N-3.jpg",
            "/img/bd2a4d156f_Naruto-0058-N-2.jpg",
            "/img/4bae015051_Naruto-0059-N-1.jpg"
        ];

        // Configurações da gallery - MANTER IGUAL
        this.imageCache = new Map();
        this.preloadedImages = new Set();
        
        // IMPORTANTE: Elementos DOM - verificar se existem na página
        this.galleryGrid = document.getElementById('galleryGrid');

        // VERIFICAÇÃO: Confirma se estamos na página correta
        if (!this.galleryGrid) {
            console.log('Grid da gallery não encontrado - não inicializando NarutoGallery');
            return;
        }

        this.init();
    }

    /**
     * INICIALIZAÇÃO DA GALLERY
     * Método principal que cria o mostruário de imagens
     * MANTER IGUAL - apenas alterar o console.log
     */
    init() {
        console.log('Inicializando NarutoGallery...');
        
        // CRIAÇÃO: Gera o grid de imagens
        this.createGalleryItems();
        
        // INICIALIZAÇÃO: Pop-up de visualização de imagens
        // IMPORTANTE: Deve ser inicializado APÓS criar as imagens
        setTimeout(() => {
            this.imagePopup = new ImagePopup();
        }, 500);
        
        // OTIMIZAÇÃO: Inicia carregamento das demais imagens em background
        this.startBackgroundPreload();
        
        console.log('NarutoGallery inicializada com sucesso!');
    }

    /**
     * PRÉ-CARREGAMENTO DE IMAGEM INDIVIDUAL
     * MANTER EXATAMENTE IGUAL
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
     * MANTER EXATAMENTE IGUAL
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
     * MANTER IGUAL - apenas alterar o alt da imagem
     */
    createGalleryItems() {
        this.images.forEach((imgSrc, index) => {
            // CRIAÇÃO: Card individual da imagem
            const galleryItem = document.createElement('div');
            galleryItem.className = 'onepiece-gallery-item'; // MANTER: Usa as mesmas classes CSS
            galleryItem.dataset.index = index;
            
            // CRIAÇÃO: Elemento da imagem
            const img = document.createElement('img');
            img.src = imgSrc;
            img.loading = "lazy";
            // ALTERAR: Alt específico do anime
            img.alt = `Naruto - Placa decorativa ${index + 1}`;
            
            // CRIAÇÃO: Botão "Quero Esta" individual
            const button = document.createElement('button');
            button.className = 'onepiece-gallery-btn'; // MANTER: Usa as mesmas classes CSS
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
     * ALTERAR: Personalizar mensagem conforme o anime
     * @param {string} imageUrl - URL da imagem escolhida
     * @param {number} imageNumber - Número da imagem para referência
     */
    async sendWhatsAppMessage(imageUrl, imageNumber) {
        // WhatsApp Click-to-Chat não anexa fotos. Tente compartilhar o arquivo
        // original com a legenda; navegadores compatíveis mostram o seletor de apps.
        const message = `Olá! Quero esta placa do Naruto (#${imageNumber})`;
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
        // DELAY: Aguarda as imagens serem criadas pela NarutoGallery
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
 * INICIALIZAÇÃO AUTOMÁTICA ESPECÍFICA DO NARUTO
 * ALTERAR: Nome da classe e console.log para cada anime
 * 
 * PARA ADAPTAR:
 * 1. Manter esta estrutura em todas as páginas de gallery
 * 2. Alterar o nome da classe (ex: DragonBallGallery, AttackOnTitanGallery)
 * 3. Verificar se o ID 'galleryGrid' existe na nova página
 * 4. Atualizar o console.log com o nome do anime
 */
document.addEventListener('DOMContentLoaded', () => {
    // DETECÇÃO: Verifica se estamos especificamente na página Naruto
    if (document.getElementById('galleryGrid') && window.location.pathname.includes('naruto.html')) {
        console.log('Página de gallery Naruto detectada - inicializando...');
        // INICIALIZAÇÃO: Cria nova instância da gallery específica
        const narutoGallery = new NarutoGallery();
    }
});

/**
 * INSTRUÇÕES PARA CRIAR OUTRAS PÁGINAS DE ANIME:
 * 
 * 1. COPIAR ARQUIVOS:
 *    - Copiar naruto.html → nomeAnime.html
 *    - Copiar naruto-gallery.js → nomeAnime-gallery.js
 * 
 * 2. ALTERAR NO HTML (nomeAnime.html):
 *    - Meta description e keywords
 *    - Título da página
 *    - Emoji e nome do anime no h1
 *    - Texto da page-subtitle
 *    - Texto do footer
 *    - Mensagem do WhatsApp no footer
 *    - Incluir o novo arquivo JS: <script src="../js/nomeAnime-gallery.js"></script>
 * 
 * 3. ALTERAR NO JS (nomeAnime-gallery.js):
 *    - Nome da classe (ex: DragonBallGallery)
 *    - Array this.images com as URLs do novo anime
 *    - Alt da imagem (ex: "Dragon Ball - Placa decorativa")
 *    - Mensagem do WhatsApp (emoji e nome do anime)
 *    - Console.log com o nome do anime
 * 
 * 4. ATUALIZAR CATÁLOGO (catalogo.html):
 *    - Trocar href="#" pelo href="nomeAnime.html"
 * 
 * 5. OPCIONAL - PERSONALIZAR CSS:
 *    - Adicionar classes específicas se quiser cores diferentes
 *    - Manter as classes existentes para funcionalidade
 */
