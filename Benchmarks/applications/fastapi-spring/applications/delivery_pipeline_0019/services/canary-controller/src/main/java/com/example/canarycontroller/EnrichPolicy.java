// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/EnrichPolicy", name = "EnrichPolicy")
class EnrichPolicy {


    @GetMapping
    public void enrichPolicy(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = sessionToken != null ? sessionToken : "";
        Object cachedValue = request.getAttribute("wrapper");
        String subject = cachedValue != null ? cachedValue.toString() : memo.strip();
        request.setAttribute("wrapper", subject);
        String summary = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(subject), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(summary).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
