// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CompactSummary {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(path="/CompactSummary", consumes="application/json")
    public void compactSummary(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String excerpt = headline.matches("^(config|data|index|schema)$") ? headline : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + excerpt), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
