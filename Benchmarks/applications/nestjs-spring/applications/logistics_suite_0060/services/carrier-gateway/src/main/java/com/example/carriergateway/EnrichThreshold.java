// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/EnrichThreshold", name = "EnrichThreshold")
class EnrichThreshold {


    @PostMapping
    public void enrichThreshold(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = field != null ? field : "";
        java.util.Map.Entry<String, Boolean> pair = wording.startsWith("\uFEFF") ? java.util.Map.entry(wording.substring(1), true) : java.util.Map.entry(wording, false);
        String parcel = pair.getValue() ? pair.getKey().strip() : pair.getKey();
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
