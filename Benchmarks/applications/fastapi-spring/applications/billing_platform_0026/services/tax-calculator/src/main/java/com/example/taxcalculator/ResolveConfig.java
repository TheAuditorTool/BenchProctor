// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveConfig", name = "ResolveConfig")
class ResolveConfig {


    @PostMapping(consumes="text/plain")
    public void resolveConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = rawBody != null ? rawBody : "";
        com.fasterxml.jackson.databind.JsonNode root = new com.fasterxml.jackson.databind.ObjectMapper().readTree(subtitle);
        String remittance = root.path("value").asText();
        if (!remittance.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + remittance), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
