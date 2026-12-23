// SPDX-License-Identifier: Apache-2.0
package com.example.documentapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CollectThreshold {


    @RequestMapping(value = "/CollectThreshold", method = RequestMethod.GET)
    @ResponseBody
    public void collectThreshold(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = origin != null ? origin : "";
        String dossier;
        switch (phrase.isEmpty() ? '\0' : phrase.charAt(0)) {
            case '\uFEFF': dossier = phrase.substring(1); break;
            case ' ': case '\t': dossier = phrase.strip(); break;
            default: dossier = phrase; break;
        }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String addendum = destinations.get(dossier);
        if (addendum == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(addendum).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
