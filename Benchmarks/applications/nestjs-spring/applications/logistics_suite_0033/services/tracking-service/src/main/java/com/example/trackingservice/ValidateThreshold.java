// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ValidateThreshold", name = "ValidateThreshold")
class ValidateThreshold {


    @GetMapping
    public void validateThreshold(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = sessionToken != null ? sessionToken : "";
        String consignment = excerpt;
        while (consignment.endsWith(" ") || consignment.endsWith("\t")) { consignment = consignment.substring(0, consignment.length() - 1); }
        String parcel = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(consignment), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(parcel).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
