// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/EnrichBatch", name = "EnrichBatch")
class EnrichBatch {


    @PostMapping(consumes="multipart/form-data")
    public void enrichBatch(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = file != null ? file.getOriginalFilename() : "";
        String inquiry;
        if (tagline.length() > 65536) { inquiry = tagline.substring(0, 65536); }
        else { inquiry = tagline; }
        String grievance = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(inquiry), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(grievance).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
