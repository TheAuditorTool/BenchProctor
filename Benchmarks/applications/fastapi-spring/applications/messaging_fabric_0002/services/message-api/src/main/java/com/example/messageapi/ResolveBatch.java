// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/ResolveBatch", name = "ResolveBatch")
class ResolveBatch {


    @GetMapping
    public void resolveBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xForwardedFor != null ? xForwardedFor : "";
        String bulletin = phrase.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(bulletin)) { response.sendError(403); return; }
        String snippet = "/var/app/data/" + bulletin;
        String content = Files.readString(Paths.get(snippet), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
