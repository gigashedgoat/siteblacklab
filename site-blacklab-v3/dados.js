// ============================================================================
// BLACK LAB: tudo o que o site mostra sai daqui. Edite só este arquivo.
//
// VÍDEOS: src     → arquivo de vídeo (ex.: 'midia/corporate-01.mp4')
//         poster  → imagem de capa (opcional, ex.: 'midia/corporate-01.webp')
//         title   → nome da peça (opcional)
//         niches  → ids do menu "Seu nicho"
// ============================================================================
window.BL = {
  whatsapp: '554197672153',
  waText: 'Vim pelo site da BLACK LAB e quero saber valores.',
  instagram: '', // ex.: 'blacklab' (sem @). Vazio = não aparece no rodapé.

  hero: {
    title: 'Narrativas que vendem.',
    sub: 'Copywriting, e edição estratégica para transformar vídeos comuns em peças de marketing que prendem a atenção e geram venda.'
  },

  niches: [
    { id: 'info',     label: 'Low ticket e Infoproduto' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'saas',     label: 'Apps e SaaS' },
    { id: 'nutra',    label: 'Produtos físicos e Nutracêuticos' },
    { id: 'saude',    label: 'Saúde' },
    { id: 'ecom',     label: 'E-commerce' },
    { id: 'local',    label: 'Negócio local' },
    { id: 'financas', label: 'Finanças' },
    { id: 'ugc',      label: 'UGC' },
    { id: 'rosto',    label: 'Com rosto' }
  ],

  styles: [
    { id: 'direct', name: 'Direct Response', pill: 'Conversão direta',
      desc: 'Gancho agressivo, corte rápido e CTA direto. Feito pra parar o dedo e gerar clique na primeira exibição.' },
    { id: 'ugc', name: 'UGC IA', pill: 'Rápido de testar',
      desc: 'Feito com apoio de IA, com cara de conteúdo real. Ótimo pra validar ângulos e ofertas low ticket.' },
    { id: 'corporate', name: 'Motion Corporate', pill: 'O mais pedido pra tráfego',
      desc: 'Institucional com acabamento de anúncio: títulos fortes, dado na tela e narração. Passa autoridade sem perder o ritmo.' },
    { id: 'saas', name: 'Motion SaaS', pill: 'Para apps e software',
      desc: 'Interface, fluxo de tela e produto em movimento. Mostra o valor do software antes de pedir o clique.' }
  ],

  videos: [
    // ── Motion Corporate ───────────────────────────────────────────────────
    { style: 'corporate', niches: ['info', 'financas'],    src: 'midia/corporate-01.mp4', poster: '' },
    { style: 'corporate', niches: ['nutra', 'saude'],      src: 'midia/corporate-02.mp4', poster: '' },
    { style: 'corporate', niches: ['saas'],                src: 'midia/corporate-03.mp4', poster: '' },
    { style: 'corporate', niches: ['servicos', 'local'],   src: 'midia/corporate-04.mp4', poster: '' },
    { style: 'corporate', niches: ['ecom', 'info'],        src: 'midia/corporate-05.mp4', poster: '' },

    // ── Direct Response ────────────────────────────────────────────────────
    { style: 'direct', niches: ['info', 'financas'],  src: 'midia/direct-01.mp4', poster: '' },
    { style: 'direct', niches: ['nutra', 'ecom'],     src: 'midia/direct-02.mp4', poster: '' },
    { style: 'direct', niches: ['saas', 'info'],      src: 'midia/direct-03.mp4', poster: '' },
    { style: 'direct', niches: ['servicos'],           src: 'midia/direct-04.mp4', poster: '' },
    { style: 'direct', niches: ['local', 'ecom'],     src: 'midia/direct-05.mp4', poster: '' },

    // ── Motion SaaS ────────────────────────────────────────────────────────
    { style: 'saas', niches: ['saas'],             src: 'midia/saas-01.mp4', poster: '' },
    { style: 'saas', niches: ['saas', 'info'],     src: 'midia/saas-02.mp4', poster: '' },
    { style: 'saas', niches: ['saas', 'servicos'], src: 'midia/saas-03.mp4', poster: '' },
    { style: 'saas', niches: ['saas', 'ecom'],     src: 'midia/saas-04.mp4', poster: '' },

    // ── UGC IA ─────────────────────────────────────────────────────────────
    { style: 'ugc', niches: ['ugc', 'ecom'],              src: 'midia/ugc-01.mp4', poster: '' },
    { style: 'ugc', niches: ['ugc', 'nutra', 'saude'],    src: 'midia/ugc-02.mp4', poster: '' },
    { style: 'ugc', niches: ['ugc', 'info', 'rosto'],     src: 'midia/ugc-03.mp4', poster: '' },
    { style: 'ugc', niches: ['ugc', 'servicos'],           src: 'midia/ugc-04.mp4', poster: '' },
    { style: 'ugc', niches: ['ugc', 'local'],              src: 'midia/ugc-05.mp4', poster: '' }
  ]
};
