// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectDecision {


    @GetMapping("/CollectDecision")
    public void collectDecision(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = origin != null ? origin : "";
        java.util.function.Supplier<String> valueSupplier = () -> headline.strip();
        String verdict = valueSupplier.get();
        java.nio.file.Path baseName = java.nio.file.Paths.get(verdict).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(grievance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
