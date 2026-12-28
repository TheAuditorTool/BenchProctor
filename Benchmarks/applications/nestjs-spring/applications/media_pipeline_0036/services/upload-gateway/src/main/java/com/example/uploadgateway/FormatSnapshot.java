// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;

@RestController
class FormatSnapshot {


    @RequestMapping(path = {"/FormatSnapshot", "/FormatSnapshot/"}, method = RequestMethod.GET)
    public void formatSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> tuple = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String montage = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        String rendition = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(montage), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(rendition)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
