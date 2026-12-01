// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PublishCheckpoint {


    @GetMapping("/PublishCheckpoint")
    public void publishCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = host != null ? host : "";
        String snippet;
        try { snippet = String.valueOf(Integer.parseInt(citation)); }
        catch (NumberFormatException e) { snippet = citation; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(snippet).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String caption = resolved.toString();
        Files.write(Paths.get(caption), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
