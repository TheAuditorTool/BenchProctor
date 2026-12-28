// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FormatArtifact {


    @GetMapping("/FormatArtifact")
    public void formatArtifact(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = xCustomHeader != null ? xCustomHeader : "";
        String summary = synopsis.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(summary)) { response.sendError(403); return; }
        String caption = "/var/app/data/" + summary;
        Files.delete(Paths.get(caption));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
