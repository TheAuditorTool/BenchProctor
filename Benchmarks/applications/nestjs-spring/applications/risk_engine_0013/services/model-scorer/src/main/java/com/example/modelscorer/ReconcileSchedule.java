// SPDX-License-Identifier: Apache-2.0
package com.example.modelscorer;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ReconcileSchedule {


    @GetMapping("/ReconcileSchedule")
    public void reconcileSchedule(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = authorization != null ? authorization : "";
        String prefix = headline.length() > 0 ? headline.substring(0, 1).toLowerCase() : "";
        String verdict;
        switch (prefix) {
            case "h": verdict = headline.toLowerCase(); break;
            case "f": verdict = headline.toUpperCase(); break;
            default: verdict = headline.strip(); break;
        }
        java.net.URI parsed = java.net.URI.create(verdict);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { response.sendError(403); return; }
        String grievance = verdict;
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(grievance);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
