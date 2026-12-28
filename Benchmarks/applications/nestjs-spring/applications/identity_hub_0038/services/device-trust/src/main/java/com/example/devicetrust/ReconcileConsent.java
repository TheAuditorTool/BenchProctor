// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ReconcileConsent {


    @PostMapping(value = {"/ReconcileConsent", "/ReconcileConsent/"}, consumes = "multipart/form-data")
    public void reconcileConsent(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = multipartField != null ? multipartField : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(tagline);
        String persona = captured.matches() ? captured.group(1) : "";
        String passage = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(persona), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(passage).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
