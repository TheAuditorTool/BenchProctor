// SPDX-License-Identifier: Apache-2.0
package com.example.revisionstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergeConfig", name = "MergeConfig")
class MergeConfig {


    @GetMapping
    public void mergeConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = id != null ? id : "";
        String byline = java.net.URLDecoder.decode(phrase, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path baseName = java.nio.file.Paths.get(byline).getFileName();
        String addendum = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(addendum);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
