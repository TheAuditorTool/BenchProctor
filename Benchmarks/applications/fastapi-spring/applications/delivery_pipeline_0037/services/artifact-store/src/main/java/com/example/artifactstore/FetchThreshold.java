// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FetchThreshold {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/FetchThreshold", consumes="text/plain")
    public void fetchThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = rawBody != null ? rawBody : "";
        String summary = normalize(synopsis);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(summary).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String headline = resolved.toString();
        String content = Files.readString(Paths.get(headline), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
