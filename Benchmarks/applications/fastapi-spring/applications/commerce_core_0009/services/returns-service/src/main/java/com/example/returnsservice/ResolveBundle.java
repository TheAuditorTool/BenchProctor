// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveBundle {


    @RequestMapping(path = {"/ResolveBundle", "/ResolveBundle/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void resolveBundle(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = xmlBody;
        java.util.Map.Entry<String, Boolean> edge = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String backorder = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String voucher = destinations.get(backorder);
        if (voucher == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(voucher).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
