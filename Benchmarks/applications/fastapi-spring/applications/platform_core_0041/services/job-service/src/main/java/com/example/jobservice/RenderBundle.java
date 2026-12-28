// SPDX-License-Identifier: Apache-2.0
package com.example.jobservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderBundle {


    @RequestMapping(path = {"/RenderBundle", "/RenderBundle/"}, method = RequestMethod.GET)
    public void renderBundle(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = userAgent != null ? userAgent : "";
        String persona = passage.replace("\u0000", "");
        String handshake = persona.matches("^(config|data|index|schema)$") ? persona : "config";
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + handshake), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
