// SPDX-License-Identifier: Apache-2.0
package com.example.sessionstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ReconcileIndex {


    @PostMapping(value = {"/ReconcileIndex", "/ReconcileIndex/"}, consumes = "multipart/form-data")
    public void reconcileIndex(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = file != null ? file.getOriginalFilename() : "";
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties property = new java.util.Properties(fieldDefaults);
        if (!passage.isBlank()) { property.setProperty("value", passage); }
        String persona = property.getProperty("value");
        String probeHost = java.net.URI.create(persona).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
