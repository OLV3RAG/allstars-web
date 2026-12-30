import {
  milisegundosHastaSiguienteCorte,
  resolverTemporada,
  type Temporada,
} from '../utils/season';

function previewActual(): string | null {
  return new URLSearchParams(window.location.search).get('preview');
}

export function aplicarTemporada(): Temporada {
  const temporada = resolverTemporada(Date.now(), previewActual());
  document.documentElement.setAttribute('data-season', temporada);
  return temporada;
}

function programarSiguienteCorte() {
  if (previewActual()) return;

  const espera = milisegundosHastaSiguienteCorte();
  if (espera === null) return;

  window.setTimeout(() => {
    aplicarTemporada();
    programarSiguienteCorte();
  }, Math.min(espera + 50, 2_147_483_647));
}

export function iniciarTemporada() {
  aplicarTemporada();
  programarSiguienteCorte();
}
