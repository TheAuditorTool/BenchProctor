// SPDX-License-Identifier: Apache-2.0
package com.example.logshipper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;

@RestController
class MergeMetric {


    @GetMapping("/MergeMetric")
    public void mergeMetric(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = sessionToken != null ? sessionToken : "";
        String gauge = notice;
        while (gauge.endsWith(" ") || gauge.endsWith("\t")) { gauge = gauge.substring(0, gauge.length() - 1); }
        String cohort = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(gauge), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(cohort)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
