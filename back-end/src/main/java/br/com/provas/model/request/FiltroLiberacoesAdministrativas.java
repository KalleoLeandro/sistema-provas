package br.com.provas.model.request;

import jakarta.validation.constraints.Positive;
import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;

public record FiltroLiberacoesAdministrativas(
    @Positive Long professorId,
    @Positive Long materiaId,
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicial,
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFinal
) {}
