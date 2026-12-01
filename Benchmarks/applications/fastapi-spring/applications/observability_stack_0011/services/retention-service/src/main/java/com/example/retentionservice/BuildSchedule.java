// SPDX-License-Identifier: Apache-2.0
package com.example.retentionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildSchedule {


    @GetMapping("/BuildSchedule")
    public void buildSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = host != null ? host : "";
        String prefix = caption.length() > 0 ? caption.substring(0, 1).toLowerCase() : "";
        String gauge;
        switch (prefix) {
            case "h": gauge = caption.toLowerCase(); break;
            case "f": gauge = caption.toUpperCase(); break;
            default: gauge = caption.strip(); break;
        }
        String cohort = gauge.matches("^(config|data|index|schema)$") ? gauge : "config";
        Files.write(Paths.get("/var/uploads/" + cohort), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
