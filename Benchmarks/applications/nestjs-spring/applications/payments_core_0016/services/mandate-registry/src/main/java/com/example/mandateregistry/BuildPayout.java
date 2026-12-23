// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/BuildPayout", name = "BuildPayout")
class BuildPayout {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(consumes="application/json")
    public void buildPayout(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Map<String, String> fields = java.util.Map.of("value", passage);
        String remittance = fields.getOrDefault("value", "");
        Files.delete(Paths.get("/var/app/data/" + remittance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
