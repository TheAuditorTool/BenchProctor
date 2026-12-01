// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import jakarta.validation.Valid;

@RestController
class RenderWindow {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/RenderWindow")
    public void renderWindow(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = req.payload;
        String prefix = citation.length() > 0 ? citation.substring(0, 1).toLowerCase() : "";
        String snippet;
        switch (prefix) {
            case "h": snippet = citation.toLowerCase(); break;
            case "f": snippet = citation.toUpperCase(); break;
            default: snippet = citation.strip(); break;
        }
        java.nio.file.Path baseName = java.nio.file.Paths.get(snippet).getFileName();
        String caption = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(caption), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
