// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
class RotateCanary {


    @PostMapping(path="/RotateCanary", consumes="multipart/form-data")
    public void rotateCanary(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = file != null ? file.getOriginalFilename() : "";
        String summary = synopsis.isEmpty() ? "default" : synopsis;
        java.net.URI parsed = java.net.URI.create(summary);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { response.sendError(403); return; }
        String headline = summary;
        String socketRaw = String.valueOf(headline);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
