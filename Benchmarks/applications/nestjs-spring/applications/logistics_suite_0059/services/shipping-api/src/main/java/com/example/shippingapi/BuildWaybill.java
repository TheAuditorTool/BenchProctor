// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class BuildWaybill {


    @RequestMapping(value = "/BuildWaybill", method = RequestMethod.GET)
    @ResponseBody
    public void buildWaybill(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = id != null ? id : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(phrase);
        String consignment = dataBuilder.toString();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String parcel = destinations.get(consignment);
        if (parcel == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(parcel).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
