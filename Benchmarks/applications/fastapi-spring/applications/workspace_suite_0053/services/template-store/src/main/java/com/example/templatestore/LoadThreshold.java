// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class LoadThreshold {


    @GetMapping("/LoadThreshold")
    public void loadThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = host != null ? host : "";
        java.util.Properties box = new java.util.Properties();
        box.setProperty("value", tagline);
        String memo = box.getProperty("value", "");
        Files.delete(Paths.get("/var/app/data/" + memo));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
