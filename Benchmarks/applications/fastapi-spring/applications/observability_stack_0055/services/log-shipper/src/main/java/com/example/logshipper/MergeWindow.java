// SPDX-License-Identifier: Apache-2.0
package com.example.logshipper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeWindow {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(value = {"/MergeWindow", "/MergeWindow/"}, consumes = "application/json")
    public void mergeWindow(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(notice);
        String gauge = dataBuilder.toString();
        String cohort = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(gauge), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(cohort).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
