// SPDX-License-Identifier: Apache-2.0
package com.example.convertservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CompactSignature {


    @GetMapping("/CompactSignature")
    public void compactSignature(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = xCustomHeader != null ? xCustomHeader : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : note.split(",")) { tokens.add(token.trim()); }
        String addendum = String.join(",", tokens);
        java.nio.file.Path baseName = java.nio.file.Paths.get(addendum).getFileName();
        String dossier = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(dossier));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
