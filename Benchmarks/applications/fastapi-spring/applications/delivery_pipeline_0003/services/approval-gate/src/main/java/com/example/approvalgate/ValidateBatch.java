// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ValidateBatch {


    @PostMapping(path="/ValidateBatch", consumes="multipart/form-data")
    public void validateBatch(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        String headline;
        switch (caption.isEmpty() ? '\0' : caption.charAt(0)) {
            case '\uFEFF': headline = caption.substring(1); break;
            case ' ': case '\t': headline = caption.strip(); break;
            default: headline = caption; break;
        }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(headline).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String notice = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(notice);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
