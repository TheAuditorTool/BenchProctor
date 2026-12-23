// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateManifest {


    @GetMapping({"/AnnotateManifest", "/AnnotateManifest/"})
    public void annotateManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = authorization != null ? authorization : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", blurb);
        String wording = fields.getOrDefault("value", "");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(wording).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String note = resolved.toString();
        String content = Files.readString(Paths.get(note), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
