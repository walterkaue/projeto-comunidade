// Marca do projeto num lugar só: trocar aqui troca em toda a interface.
// (index.html, manifest, offline.html e a imagem de prévia têm o nome escrito à mão: ao trocar, procure o nome no repositório.)

/** Decisão do Kauê em 21/12/2026. É feminino: "a Roda de Gente", "da Roda de Gente". */
export const NOME = 'Roda de Gente';

/** Nome curto, para a tela inicial do celular. */
export const NOME_CURTO = 'Roda de Gente';

/** Nome até dezembro de 2026. Ainda aparece no endereço e no e-mail, e continua barrado no texto dos eventos. */
export const NOME_ANTERIOR = 'Projeto Comunidade';

/**
 * Quem mantém o projeto e responde pelos dados (controlador, LGPD) enquanto não existir a associação.
 * Decisão do Kauê em 05/11/2026. Quando a associação existir, trocar aqui pelo nome dela.
 */
export const RESPONSAVEL = 'Kauê Sevilhano Walter';

/** Único e-mail de contato da plataforma (dúvidas, denúncias, pedidos de remoção). */
export const EMAIL_CONTATO = 'contato.projetocomunidade@gmail.com';

/** Prazo público de resposta a uma denúncia (docs/produto.md, seção 3). */
export const PRAZO_DENUNCIA_DIAS_UTEIS = 5;

/**
 * Prazo para outro risco a criança ou adolescente, ameaça, golpe em andamento, aviso falso de perigo ou em nome de
 * órgão público. Conteúdo sexual com criança ou adolescente não espera prazo: é bloqueado ao ser lido.
 */
export const PRAZO_URGENTE_HORAS = 24;

/** Prazo para dado pessoal exposto. */
export const PRAZO_DADO_PESSOAL_HORAS = 48;

/**
 * Métricas de visita, sem cookie. Vazio = desligado: nenhum script de fora é carregado.
 * Só o script de métricas pode falar com outro site (ver testes/privacidade.test.ts).
 * Conta criada: 'projetocomunidade'. Como ligar: src/comum/metricas.ts.
 */
export const METRICAS_ID = 'projetocomunidade';

/**
 * Lançamento público (divulgação). Enquanto for false, Termos, Privacidade e Regras de uso mostram a faixa
 * "Versão provisória, em revisão jurídica". Só vira true depois que o advogado aprovar os textos.
 */
export const LANCAMENTO_PUBLICO = false;
