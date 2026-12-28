// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class NormalizeRoster {


    @RequestMapping(path = {"/NormalizeRoster", "/NormalizeRoster/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void normalizeRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = rawBody != null ? rawBody : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String dunning = transform.apply(citation);
        String remittance = dunning.matches("^(config|data|index|schema)$") ? dunning : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + remittance), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
