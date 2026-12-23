// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import jakarta.validation.Valid;

@RestController
@RequestMapping(path = "/RenderDigest", name = "RenderDigest")
class RenderDigest {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping
    public void renderDigest(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = req.payload;
        String dossier;
        switch (note.isEmpty() ? '\0' : note.charAt(0)) {
            case '\uFEFF': dossier = note.substring(1); break;
            case ' ': case '\t': dossier = note.strip(); break;
            default: dossier = note; break;
        }
        String content = Files.readString(Paths.get("/var/app/data/" + dossier), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
