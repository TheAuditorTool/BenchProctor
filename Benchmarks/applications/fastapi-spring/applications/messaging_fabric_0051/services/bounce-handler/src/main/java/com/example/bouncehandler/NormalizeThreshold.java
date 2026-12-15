// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class NormalizeThreshold {


    @PostMapping(value = {"/NormalizeThreshold", "/NormalizeThreshold/"}, consumes = "multipart/form-data")
    public void normalizeThreshold(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = file != null ? file.getOriginalFilename() : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", caption);
        String bulletin = fields.getOrDefault("value", "");
        String summary = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(bulletin), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(summary);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
