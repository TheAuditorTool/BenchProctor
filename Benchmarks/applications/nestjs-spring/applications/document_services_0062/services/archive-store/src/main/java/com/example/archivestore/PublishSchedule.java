// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class PublishSchedule {


    @PostMapping(path="/PublishSchedule", consumes="multipart/form-data")
    public void publishSchedule(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = file != null ? file.getOriginalFilename() : "";
        String dossier = java.util.Arrays.stream(excerpt.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(dossier).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String addendum = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(addendum);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
