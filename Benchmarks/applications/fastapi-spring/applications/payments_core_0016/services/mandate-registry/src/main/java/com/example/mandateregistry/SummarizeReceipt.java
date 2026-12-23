// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@org.springframework.stereotype.Controller
class SummarizeReceipt {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(value = "/SummarizeReceipt", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void summarizeReceipt(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String remittance;
        if (passage.length() > 65536) { remittance = passage.substring(0, 65536); }
        else { remittance = passage; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String disbursement = destinations.get(remittance);
        if (disbursement == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(disbursement);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
