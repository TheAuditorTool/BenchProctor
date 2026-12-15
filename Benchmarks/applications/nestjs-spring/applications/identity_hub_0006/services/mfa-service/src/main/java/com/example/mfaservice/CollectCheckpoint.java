// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CollectCheckpoint {


    @GetMapping("/CollectCheckpoint")
    public void collectCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = sessionToken != null ? sessionToken : "";
        String persona = excerpt.replace("\u0000", "");
        String wording = persona.matches("^(config|data|index|schema)$") ? persona : "config";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + wording)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
