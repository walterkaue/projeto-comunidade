import { describe, expect, it } from 'vitest';
import { avisoDeAusencia, type Ausencia } from './ausencia';

const a: Ausencia = { ate: '2026-12-28', periodo: 'De 23 a 28 de dezembro de 2026' };

describe('aviso de respostas mais lentas', () => {
  it('aparece antes e durante o período, até o fim do último dia', () => {
    for (const d of [new Date(2026, 11, 21, 18), new Date(2026, 11, 23), new Date(2026, 11, 28, 23, 59)]) {
      expect(avisoDeAusencia(d, a)).toContain('De 23 a 28 de dezembro de 2026, as respostas vão demorar mais');
    }
  });

  it('some sozinho no dia seguinte, e sem período não aparece', () => {
    expect(avisoDeAusencia(new Date(2026, 11, 29), a)).toBe('');
    expect(avisoDeAusencia(new Date(2027, 0, 2), a)).toBe('');
    expect(avisoDeAusencia(new Date(2026, 11, 23), null)).toBe('');
  });

  it('diz o que fazer em caso de perigo', () => {
    expect(avisoDeAusencia(new Date(2026, 11, 23), a)).toContain('190');
  });
});
