// SPDX-License-Identifier: Apache-2.0
package com.example.retentionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class SummarizeConfig {


    @GetMapping("/SummarizeConfig")
    public void summarizeConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = userAgent != null ? userAgent : "";
        String gauge;
        try { gauge = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { gauge = caption; }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(gauge)) { response.sendError(403); return; }
        String cohort = "/var/app/data/" + gauge;
        Files.write(Paths.get(cohort), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
