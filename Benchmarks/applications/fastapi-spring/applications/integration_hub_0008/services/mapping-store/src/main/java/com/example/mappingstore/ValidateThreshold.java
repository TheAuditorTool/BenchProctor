// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ValidateThreshold {


    @GetMapping("/ValidateThreshold")
    public void validateThreshold(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("INTEGRATIONS_INPUT_0008")).orElse("");
        String handshake = String.format("%s", preface);
        String paragraph = handshake.matches("^(config|data|index|schema)$") ? handshake : "config";
        Files.delete(Paths.get("/var/app/data/" + paragraph));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
