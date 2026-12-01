// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildPolicy {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/BuildPolicy")
    public void buildPolicy(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xCustomHeader != null ? xCustomHeader : "";
        String handshake = normalize(phrase);
        String blurb = handshake.matches("^(config|data|index|schema)$") ? handshake : "config";
        Files.delete(Paths.get("/var/app/data/" + blurb));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
