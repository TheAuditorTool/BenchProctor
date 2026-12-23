// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchAllocation {


    @RequestMapping(path = {"/FetchAllocation", "/FetchAllocation/"}, method = RequestMethod.GET)
    public void fetchAllocation(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = origin != null ? origin : "";
        java.util.Map.Entry<String, Boolean> tuple = snippet.startsWith("\uFEFF") ? java.util.Map.entry(snippet.substring(1), true) : java.util.Map.entry(snippet, false);
        String restock = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        String probeHost = java.net.URI.create(restock).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
