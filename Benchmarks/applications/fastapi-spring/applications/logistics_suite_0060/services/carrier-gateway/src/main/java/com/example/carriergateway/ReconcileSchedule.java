// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ReconcileSchedule", name = "ReconcileSchedule")
class ReconcileSchedule {


    @PostMapping(consumes="application/xml")
    public void reconcileSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = xmlBody;
        String parcel = wording.substring(0, Math.min(wording.length(), 1048576));
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String consignment = destinations.get(parcel);
        if (consignment == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(consignment).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
