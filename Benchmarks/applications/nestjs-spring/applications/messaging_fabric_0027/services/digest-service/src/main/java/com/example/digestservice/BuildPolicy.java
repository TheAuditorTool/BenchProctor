// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildPolicy {

    static final class FormData {
        private final String payload;
        FormData(String payload) { this.payload = payload; }
        String getPayload() { return payload; }
    }

    @GetMapping("/BuildPolicy")
    public void buildPolicy(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xCustomHeader != null ? xCustomHeader : "";
        FormData payload = new FormData(memo);
        String bulletin = payload.getPayload();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(bulletin).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String passage = resolved.toString();
        Files.delete(Paths.get(passage));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
