// SPDX-License-Identifier: Apache-2.0
package com.example.revisionstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class FetchSchedule {


    @RequestMapping(path = {"/FetchSchedule", "/FetchSchedule/"}, method = RequestMethod.GET)
    public void fetchSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = xCustomHeader != null ? xCustomHeader : "";
        String byline;
        if (synopsis.length() > 65536) { byline = synopsis.substring(0, 65536); }
        else { byline = synopsis; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String addendum = destinations.get(byline);
        if (addendum == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(addendum);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
