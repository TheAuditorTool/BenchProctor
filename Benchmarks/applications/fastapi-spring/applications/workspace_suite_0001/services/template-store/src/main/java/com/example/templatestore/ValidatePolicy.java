// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ValidatePolicy {


    @GetMapping("/ValidatePolicy")
    public void validatePolicy(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = referer != null ? referer : "";
        String heading = passage.isEmpty() ? "default" : passage;
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(heading).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String blurb = resolved.toString();
        String content = Files.readString(Paths.get(blurb), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
