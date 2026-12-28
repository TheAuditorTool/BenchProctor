// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PublishSyndication {


    @RequestMapping(path = {"/PublishSyndication", "/PublishSyndication/"}, method = RequestMethod.GET)
    public void publishSyndication(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = referer != null ? referer : "";
        String byline;
        try { byline = String.valueOf(Integer.parseInt(transcript)); }
        catch (NumberFormatException e) { byline = transcript; }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + byline), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
