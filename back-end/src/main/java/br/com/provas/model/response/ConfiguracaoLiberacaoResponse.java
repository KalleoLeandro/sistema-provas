package br.com.provas.model.response;

import br.com.provas.model.request.ComposicaoProvaRequest;
import br.com.provas.model.request.ConfiguracaoProvaRequest;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ConfiguracaoLiberacaoResponse(
    String titulo, String materia, Instant disponivelEm, Instant encerraEm,
    int duracaoMinutos, BigDecimal valorTotal, int quantidadeQuestoes,
    List<AssuntoResponse> assuntos, ConfiguracaoProvaRequest configuracao,
    List<ComposicaoProvaRequest> composicao
) {}
