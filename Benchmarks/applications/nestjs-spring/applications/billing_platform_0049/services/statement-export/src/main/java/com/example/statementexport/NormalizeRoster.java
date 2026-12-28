// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
class NormalizeRoster {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }
    private static String stripWhitespace(String v) { return v.strip(); }

    @RequestMapping(path = {"/NormalizeRoster", "/NormalizeRoster/"}, method = RequestMethod.POST)
    public void normalizeRoster(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = req.payload;
        String dunning = stripWhitespace(citation);
        String remittance = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(dunning), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(remittance).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
