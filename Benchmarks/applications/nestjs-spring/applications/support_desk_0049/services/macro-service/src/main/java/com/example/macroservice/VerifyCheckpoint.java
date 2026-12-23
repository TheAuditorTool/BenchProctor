// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@org.springframework.stereotype.Controller
class VerifyCheckpoint {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(value = "/VerifyCheckpoint", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void verifyCheckpoint(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Map.Entry<String, Boolean> edge = passage.startsWith("\uFEFF") ? java.util.Map.entry(passage.substring(1), true) : java.util.Map.entry(passage, false);
        String inquiry = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String grievance = destinations.get(inquiry);
        if (grievance == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(grievance);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
