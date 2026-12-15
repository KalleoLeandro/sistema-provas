package br.com.provas;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
class ProvasApplicationTests {

    @Autowired
    private WebApplicationContext contexto;

	@Test
	void contextLoads() {
	}

    @Test
    void aplicaFiltrosNaConsultaAdministrativa() throws Exception {
        var mvc = MockMvcBuilders.webAppContextSetup(contexto).apply(springSecurity()).build();
        mvc.perform(get("/administradores/provas").with(user("admin-teste").roles("ADMINISTRADOR")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.itens").isArray());
        mvc.perform(get("/administradores/provas")
                .with(user("admin-teste").roles("ADMINISTRADOR"))
                .param("professorId", "9223372036854775807")
                .param("materiaId", "9223372036854775807")
                .param("dataInicial", "2026-01-01")
                .param("dataFinal", "2026-01-01"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(0));
    }

}
