import { evaluarContexto } from './reglas-contexto';

describe('Motor de reglas contextuales Nail Studio', () => {
  it('R1 habilita mapas con GPS y red', () => {
    const decision = evaluarContexto({ tieneUbicacion: true, tieneRed: true });
    expect(decision.regla).toBe('R1');
    expect(decision.permiteMapas).toBeTrue();
  });

  it('R2 bloquea mapas cuando no hay red', () => {
    const decision = evaluarContexto({ tieneUbicacion: true, tieneRed: false });
    expect(decision.regla).toBe('R2');
    expect(decision.permiteMapas).toBeFalse();
  });

  it('R3 bloquea mapas cuando no existe posición, aunque haya red', () => {
    const decision = evaluarContexto({ tieneUbicacion: false, tieneRed: true });
    expect(decision.regla).toBe('R3');
    expect(decision.permiteMapas).toBeFalse();
  });

  it('R3 tiene prioridad cuando tampoco existe red', () => {
    const decision = evaluarContexto({ tieneUbicacion: false, tieneRed: false });
    expect(decision.regla).toBe('R3');
    expect(decision.permiteMapas).toBeFalse();
  });
});
