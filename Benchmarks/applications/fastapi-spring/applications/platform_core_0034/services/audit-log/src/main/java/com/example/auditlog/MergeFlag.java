// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class MergeFlag {

    static final class FormData {
        private final String payload;
        FormData(String payload) { this.payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
        String getPayload() { return payload; }
    }

    @GetMapping("/MergeFlag")
    public void mergeFlag(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = id != null ? id : "";
        FormData payload = new FormData(subtitle);
        String handshake = payload.getPayload();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(handshake).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String persona = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(persona)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
