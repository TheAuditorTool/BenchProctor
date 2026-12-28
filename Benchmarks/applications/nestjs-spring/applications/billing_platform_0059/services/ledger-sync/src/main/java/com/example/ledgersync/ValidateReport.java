// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ValidateReport {


    @GetMapping({"/ValidateReport", "/ValidateReport/"})
    public void validateReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = authorization != null ? authorization : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", wording);
        String remittance = sw.toString();
        String dunning = remittance.matches("^(config|data|index|schema)$") ? remittance : "config";
        Files.delete(Paths.get("/var/app/data/" + dunning));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
