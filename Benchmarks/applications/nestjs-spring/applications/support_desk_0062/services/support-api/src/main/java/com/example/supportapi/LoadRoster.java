// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class LoadRoster {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/LoadRoster")
    public void loadRoster(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        String inquiry = normalize(blurb);
        java.nio.file.Path baseName = java.nio.file.Paths.get(inquiry).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(grievance), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
