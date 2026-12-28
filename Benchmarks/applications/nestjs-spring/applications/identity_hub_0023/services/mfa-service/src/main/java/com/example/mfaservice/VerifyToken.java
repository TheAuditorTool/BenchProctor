// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;

@org.springframework.stereotype.Controller
class VerifyToken {


    @RequestMapping(value = "/VerifyToken/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void verifyToken(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = pathId.replaceFirst("^/", "");
        String persona;
        switch (subtitle.isEmpty() ? '\0' : subtitle.charAt(0)) {
            case '\uFEFF': persona = subtitle.substring(1); break;
            case ' ': case '\t': persona = subtitle.strip(); break;
            default: persona = subtitle; break;
        }
        String footnote = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(persona), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(footnote)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
