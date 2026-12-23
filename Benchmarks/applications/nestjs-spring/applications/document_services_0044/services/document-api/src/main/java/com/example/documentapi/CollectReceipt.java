// SPDX-License-Identifier: Apache-2.0
package com.example.documentapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CollectReceipt {


    @RequestMapping(value = "/CollectReceipt", method = RequestMethod.GET)
    @ResponseBody
    public void collectReceipt(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = authorization != null ? authorization : "";
        String dossier = java.util.stream.Stream.of(phrase, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String addendum = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(dossier), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(addendum).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
