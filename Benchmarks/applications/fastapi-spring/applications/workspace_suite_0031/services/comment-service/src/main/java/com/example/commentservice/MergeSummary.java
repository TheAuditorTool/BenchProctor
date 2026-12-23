// SPDX-License-Identifier: Apache-2.0
package com.example.commentservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeSummary {


    @RequestMapping(path = {"/MergeSummary", "/MergeSummary/"}, method = RequestMethod.GET)
    public void mergeSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xCustomHeader != null ? xCustomHeader : "";
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties container = new java.util.Properties(fieldDefaults);
        if (!caption.isBlank()) { container.setProperty("value", caption); }
        String synopsis = container.getProperty("value");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(synopsis).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String snippet = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(snippet);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
