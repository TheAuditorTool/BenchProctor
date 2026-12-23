// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class FormatIndex {


    @RequestMapping(path = {"/FormatIndex", "/FormatIndex/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void formatIndex(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = file != null ? file.getOriginalFilename() : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(subtitle);
        String grievance = dataBuilder.toString();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String verdict = destinations.get(grievance);
        if (verdict == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(verdict).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
