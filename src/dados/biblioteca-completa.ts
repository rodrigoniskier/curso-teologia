import { biblioteca as bibliotecaPrincipal } from './biblioteca';
import { bibliotecaExtra } from './biblioteca-extra';
import { bibliotecaFinal } from './biblioteca-final';
import { bibliotecaAprofundamento } from './biblioteca-aprofundamento';
import { bibliotecaHistoriaModerna } from './biblioteca-historia-moderna';
import { bibliotecaReforma } from './biblioteca-reforma';
import { bibliotecaFilosofia } from './biblioteca-filosofia';
import { bibliotecaLinguas } from './biblioteca-linguas';
import { bibliotecaTe03 } from './biblioteca-te03';
import { bibliotecaMetodologia } from './biblioteca-metodologia';
import { bibliotecaTp55 } from './biblioteca-tp55';
import { bibliotecaCg11 } from './biblioteca-cg11';
import { bibliotecaTp14 } from './biblioteca-tp14';

/** Acervo completo consumido pela interface. */
export const biblioteca = [
  ...bibliotecaPrincipal,
  ...bibliotecaExtra,
  ...bibliotecaFinal,
  ...bibliotecaAprofundamento,
  ...bibliotecaHistoriaModerna,
  ...bibliotecaReforma,
  ...bibliotecaFilosofia,
  ...bibliotecaLinguas,
  ...bibliotecaTe03,
  ...bibliotecaMetodologia,
  ...bibliotecaTp55,
  ...bibliotecaCg11,
  ...bibliotecaTp14,
];

export const porDisciplina = (codigo: string) =>
  biblioteca.filter((o) => o.disciplinas.includes(codigo));

export type { ObraLivre } from './biblioteca';
