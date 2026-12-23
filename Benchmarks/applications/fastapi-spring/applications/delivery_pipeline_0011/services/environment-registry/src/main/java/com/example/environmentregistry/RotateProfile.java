// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class RotateProfile {


    @PostMapping(path="/RotateProfile", consumes="multipart/form-data")
    public void rotateProfile(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = file != null ? file.getOriginalFilename() : "";
        String phrase = java.util.Optional.ofNullable(passage).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> passage);
        java.nio.file.Path baseName = java.nio.file.Paths.get(phrase).getFileName();
        String caption = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(caption), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
