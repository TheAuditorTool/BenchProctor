// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ReconcileArtifact", name = "ReconcileArtifact")
class ReconcileArtifact {


    @PostMapping
    public void reconcileArtifact(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = field != null ? field : "";
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties store = new java.util.Properties(fieldDefaults);
        if (!note.isBlank()) { store.setProperty("value", note); }
        String summary = store.getProperty("value");
        java.net.URI parsed = java.net.URI.create(summary);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(summary);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
