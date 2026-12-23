// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/NormalizeProfile", name = "NormalizeProfile")
class NormalizeProfile {


    @PostMapping(consumes="multipart/form-data")
    public void normalizeProfile(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = file != null ? file.getOriginalFilename() : "";
        String tagline = headline.isEmpty() ? "default" : headline;
        java.nio.file.Path baseName = java.nio.file.Paths.get(tagline).getFileName();
        String excerpt = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(excerpt), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
