// SPDX-License-Identifier: Apache-2.0
package com.example.assetlibrary;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;

@RestController
class ArchiveSyndication {


    @RequestMapping(path = {"/ArchiveSyndication", "/ArchiveSyndication/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void archiveSyndication(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = xmlBody;
        byte[] raw = summary.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String addendum = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        String byline = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(addendum), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(byline)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
