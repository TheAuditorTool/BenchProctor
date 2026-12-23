// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/EnrichDigest", name = "EnrichDigest")
class EnrichDigest {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(consumes="application/json")
    public void enrichDigest(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties property = new java.util.Properties(fieldDefaults);
        if (!phrase.isBlank()) { property.setProperty("value", phrase); }
        String montage = property.getProperty("value");
        String rendition = montage.matches("^(config|data|index|schema)$") ? montage : "config";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + rendition)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
