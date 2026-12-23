// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ExportConfig {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(value = {"/ExportConfig", "/ExportConfig/"}, consumes = "application/json")
    public void exportConfig(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String byline = transform.apply(note);
        java.nio.file.Path baseName = java.nio.file.Paths.get(byline).getFileName();
        String addendum = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        try (java.io.InputStream dataIn = new java.io.FileInputStream(addendum)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
