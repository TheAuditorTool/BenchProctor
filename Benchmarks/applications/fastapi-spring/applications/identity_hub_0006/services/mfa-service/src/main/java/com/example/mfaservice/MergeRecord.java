// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
class MergeRecord {


    @RequestMapping(path = {"/MergeRecord", "/MergeRecord/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void mergeRecord(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = file != null ? file.getOriginalFilename() : "";
        String persona = java.util.stream.Stream.of(excerpt, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String wording = destinations.get(persona);
        if (wording == null) { response.sendError(400, "unknown destination"); return; }
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(wording)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
