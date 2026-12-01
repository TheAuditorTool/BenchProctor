// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class RotateIndex {


    @PostMapping(path="/RotateIndex", consumes="multipart/form-data")
    public void rotateIndex(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = file != null ? file.getOriginalFilename() : "";
        String montage;
        try { montage = String.valueOf(Integer.parseInt(quotation)); }
        catch (NumberFormatException e) { montage = quotation; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(montage).getFileName();
        String rendition = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(rendition), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
