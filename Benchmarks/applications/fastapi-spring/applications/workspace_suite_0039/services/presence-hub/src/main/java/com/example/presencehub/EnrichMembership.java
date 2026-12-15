// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class EnrichMembership {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(path = {"/EnrichMembership", "/EnrichMembership/"}, method = RequestMethod.POST, consumes = "application/json")
    public void enrichMembership(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String heading;
        switch (headline.isEmpty() ? '\0' : headline.charAt(0)) {
            case '\uFEFF': heading = headline.substring(1); break;
            case ' ': case '\t': heading = headline.strip(); break;
            default: heading = headline; break;
        }
        String footnote = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(heading), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(footnote);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
