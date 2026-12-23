// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/VerifyDigest", name = "VerifyDigest")
class VerifyDigest {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(consumes="application/json")
    public void verifyDigest(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String headline = java.util.Optional.ofNullable(caption).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> caption);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(headline).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String notice = resolved.toString();
        java.nio.file.Files.copy(java.nio.file.Paths.get(notice), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
