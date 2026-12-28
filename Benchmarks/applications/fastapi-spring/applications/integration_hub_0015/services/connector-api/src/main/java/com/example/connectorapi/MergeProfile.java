// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class MergeProfile {


    @PostMapping({"/MergeProfile", "/MergeProfile/"})
    public void mergeProfile(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = field != null ? field : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", note));
        String handshake = options.get("value");
        java.nio.file.Path baseName = java.nio.file.Paths.get(handshake).getFileName();
        String excerpt = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(excerpt), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
