export type Temporada = 'christmas' | 'newyear' | 'default';

export const TEMPORADAS: readonly Temporada[] = ['christmas', 'newyear', 'default'];

/** Corte Navidad → Año Nuevo, CST (UTC-6). */
export const CORTE_ANIO_NUEVO_ISO = '2026-12-31T23:59:59-06:00';
/** Corte Año Nuevo → diseño deportivo oficial, CST (UTC-6). */
export const CORTE_DEFAULT_ISO = '2027-01-06T00:00:00-06:00';

export const CORTE_ANIO_NUEVO_MS = Date.parse(CORTE_ANIO_NUEVO_ISO);
export const CORTE_DEFAULT_MS = Date.parse(CORTE_DEFAULT_ISO);

export function esTemporada(valor: string | null | undefined): valor is Temporada {
  return valor === 'christmas' || valor === 'newyear' || valor === 'default';
}

export function resolverTemporada(
  ahoraMs: number = Date.now(),
  preview: string | null | undefined = undefined,
): Temporada {
  if (esTemporada(preview)) return preview;
  if (ahoraMs < CORTE_ANIO_NUEVO_MS) return 'christmas';
  if (ahoraMs < CORTE_DEFAULT_MS) return 'newyear';
  return 'default';
}

export function milisegundosHastaSiguienteCorte(ahoraMs: number = Date.now()): number | null {
  if (ahoraMs < CORTE_ANIO_NUEVO_MS) return CORTE_ANIO_NUEVO_MS - ahoraMs;
  if (ahoraMs < CORTE_DEFAULT_MS) return CORTE_DEFAULT_MS - ahoraMs;
  return null;
}

export function restanteHastaAnioNuevo(ahoraMs: number = Date.now()) {
  const restante = Math.max(0, CORTE_ANIO_NUEVO_MS - ahoraMs);
  const totalSegundos = Math.floor(restante / 1000);

  return {
    dias: Math.floor(totalSegundos / 86_400),
    horas: Math.floor((totalSegundos % 86_400) / 3_600),
    minutos: Math.floor((totalSegundos % 3_600) / 60),
    segundos: totalSegundos % 60,
    agotado: restante <= 0,
  };
}
