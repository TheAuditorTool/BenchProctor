// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
class FormatProfile {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(path = {"/FormatProfile", "/FormatProfile/"}, method = RequestMethod.POST)
    public void formatProfile(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = req.payload;
        java.util.Map.Entry<String, Boolean> edge = citation.startsWith("\uFEFF") ? java.util.Map.entry(citation.substring(1), true) : java.util.Map.entry(citation, false);
        String dunning = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        String probeHost = java.net.URI.create(dunning).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
