package br.com.provas.model.response;

import java.time.Instant;

public record LiberacaoAdministrativaResponse(
    Long id, String titulo, String professor, String materia, TurmaResponse turma,
    Instant criadoEm, Instant disponivelEm, Instant encerraEm
) {}
