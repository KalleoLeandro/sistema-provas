package br.com.provas.controller;

import br.com.provas.model.request.FiltroLiberacoesAdministrativas;
import br.com.provas.model.response.ConfiguracaoLiberacaoResponse;
import br.com.provas.model.response.LiberacaoAdministrativaResponse;
import br.com.provas.model.response.PaginaResponse;
import br.com.provas.service.ProvaService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/administradores/provas")
public class ProvaAdministrativaController {
    private final ProvaService service;

    public ProvaAdministrativaController(ProvaService service) {
        this.service = service;
    }

    @GetMapping
    public PaginaResponse<LiberacaoAdministrativaResponse> listar(
        @RequestParam(defaultValue = "1") @Min(1) int pagina,
        @RequestParam(defaultValue = "15") @Pattern(regexp = "15|25|50") String tamanho,
        @Valid @ModelAttribute FiltroLiberacoesAdministrativas filtro
    ) {
        return service.listarParaAdministracao(pagina, Integer.parseInt(tamanho), filtro);
    }

    @GetMapping("/{id}")
    public ConfiguracaoLiberacaoResponse consultarConfiguracao(@PathVariable @Positive Long id) {
        return service.consultarConfiguracaoParaAdministracao(id);
    }

    @GetMapping("/{id}/token")
    public ResponseEntity<TokenResponse> consultarToken(@PathVariable @Positive Long id) {
        return ResponseEntity.ok()
            .cacheControl(CacheControl.noStore())
            .body(new TokenResponse(service.consultarTokenParaAdministracao(id)));
    }

    public record TokenResponse(String token) {
        @Override
        public String toString() { return "TokenResponse[token omitido]"; }
    }
}
