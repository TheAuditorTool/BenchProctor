// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/ResolveRoster", name = "ResolveRoster")
class ResolveRoster {


    @PostMapping(consumes="multipart/form-data")
    public void resolveRoster(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties box = new java.util.Properties(fieldDefaults);
        if (!memo.isBlank()) { box.setProperty("value", memo); }
        String rendition = box.getProperty("value");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(rendition)) { response.sendError(403); return; }
        String montage = "/var/app/data/" + rendition;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(montage)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
