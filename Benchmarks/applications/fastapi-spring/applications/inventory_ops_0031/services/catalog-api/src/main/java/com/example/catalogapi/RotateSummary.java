// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class RotateSummary {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(path = {"/RotateSummary", "/RotateSummary/"}, method = RequestMethod.POST, consumes = "application/json")
    public void rotateSummary(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", summary));
        String restock = options.get("value");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(restock.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
