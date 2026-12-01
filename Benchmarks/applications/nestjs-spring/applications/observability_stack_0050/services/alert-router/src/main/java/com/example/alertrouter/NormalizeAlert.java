// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class NormalizeAlert {


    @GetMapping("/NormalizeAlert")
    public void normalizeAlert(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        String gauge = String.join(" ", subtitle.split("[ \\t]+"));
        java.nio.file.Path baseName = java.nio.file.Paths.get(gauge).getFileName();
        String cohort = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(cohort));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
