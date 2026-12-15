// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/NormalizeThreshold", name = "NormalizeThreshold")
class NormalizeThreshold {


    @PostMapping(consumes="application/xml")
    public void normalizeThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        String bulletin;
        try { bulletin = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { bulletin = caption; }
        String summary = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(bulletin), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(summary).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
