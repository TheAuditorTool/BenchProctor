// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PublishBatch {


    @RequestMapping(value = "/PublishBatch", method = RequestMethod.POST)
    @ResponseBody
    public void publishBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = field != null ? field : "";
        String bulletin = java.util.Arrays.stream(headline.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String excerpt = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(bulletin), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(excerpt).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
