// SPDX-License-Identifier: Apache-2.0
package com.example.escalationservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class VerifySummary {


    @GetMapping("/VerifySummary")
    public void verifySummary(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0004")).orElse("");
        String grievance = passage.substring(0, Math.min(passage.length(), 1048576));
        java.nio.file.Path baseName = java.nio.file.Paths.get(grievance).getFileName();
        String inquiry = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(inquiry);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
