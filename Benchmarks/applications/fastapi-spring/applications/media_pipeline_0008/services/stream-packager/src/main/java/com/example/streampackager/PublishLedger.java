// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishLedger {


    @PostMapping(path="/PublishLedger", consumes="application/xml")
    public void publishLedger(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = xmlBody;
        byte[] raw = note.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String montage = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(montage).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String rendition = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(rendition);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
