// Aviso de respostas mais lentas na página "Como denunciar" (regra em docs/moderacao.md: avisar antes, com as datas).
// Some sozinho depois do último dia. Para um novo período, troque o objeto; sem período, use null.

import { esc } from '../comum/html';
import { icone } from '../comum/icones';

export interface Ausencia {
  /** Último dia do aviso, no formato AAAA-MM-DD, contado no relógio do aparelho. */
  ate: string;
  /** O período, como aparece no texto. */
  periodo: string;
}

export const AUSENCIA: Ausencia | null = { ate: '2026-12-28', periodo: 'De 23 a 28 de dezembro de 2026' };

const doisDigitos = (n: number) => String(n).padStart(2, '0');
const diaLocal = (d: Date) => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;

/** O aviso em HTML, ou vazio quando não há período ou ele já passou. */
export function avisoDeAusencia(hoje: Date = new Date(), a: Ausencia | null = AUSENCIA): string {
  if (!a || diaLocal(hoje) > a.ate) return '';
  return `<div class="aviso-atencao" role="note" data-ausencia>${icone('atencao', { classe: 'aviso-icone' })}<div class="aviso-corpo"><p><strong>${esc(a.periodo)}, as respostas vão demorar mais</strong> do que os prazos desta página. Se alguém estiver em perigo, não espere por nós: ligue para a polícia (190).</p></div></div>`;
}
