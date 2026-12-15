// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CollectPolicy {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(value = "/CollectPolicy", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void collectPolicy(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String inquiry = java.util.Optional.ofNullable(tagline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> tagline);
        String grievance = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(inquiry), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(grievance).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
