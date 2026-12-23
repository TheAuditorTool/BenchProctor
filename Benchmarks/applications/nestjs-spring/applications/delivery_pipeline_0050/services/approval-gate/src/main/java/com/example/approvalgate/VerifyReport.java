// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class VerifyReport {


    @RequestMapping(path = {"/VerifyReport", "/VerifyReport/"}, method = RequestMethod.GET)
    public void verifyReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = origin != null ? origin : "";
        String blurb;
        switch (headline.isEmpty() ? '\0' : headline.charAt(0)) {
            case '\uFEFF': blurb = headline.substring(1); break;
            case ' ': case '\t': blurb = headline.strip(); break;
            default: blurb = headline; break;
        }
        String notice = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(blurb), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(notice).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
