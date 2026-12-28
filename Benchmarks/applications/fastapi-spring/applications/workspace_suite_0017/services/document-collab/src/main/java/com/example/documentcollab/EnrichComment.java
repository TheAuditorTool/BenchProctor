// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/EnrichComment", name = "EnrichComment")
class EnrichComment {


    @GetMapping
    public void enrichComment(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0017")).orElse("");
        String footnote = java.util.stream.Stream.of(phrase, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(footnote).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String memo = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(memo)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
