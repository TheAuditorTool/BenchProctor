// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
class FormatDecision {


    @PostMapping(value = {"/FormatDecision", "/FormatDecision/"}, consumes = "multipart/form-data")
    public void formatDecision(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = file != null ? file.getOriginalFilename() : "";
        java.util.function.Function<String, String> primary = s -> s.replaceAll("\\t+", " ");
        java.util.function.Function<String, String> stripChain = primary.andThen(String::strip);
        String verdict = stripChain.apply(notice);
        String grievance = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(verdict), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(grievance)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
