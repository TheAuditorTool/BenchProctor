// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeDigest {


    @GetMapping({"/MergeDigest", "/MergeDigest/"})
    public void mergeDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = referer != null ? referer : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", blurb);
        String wording = fields.getOrDefault("value", "");
        String note = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(wording), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(note);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
