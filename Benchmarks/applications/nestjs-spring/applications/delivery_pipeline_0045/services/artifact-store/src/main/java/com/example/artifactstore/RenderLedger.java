// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RenderLedger {


    @PostMapping(value = {"/RenderLedger", "/RenderLedger/"}, consumes = "multipart/form-data")
    public void renderLedger(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = multipartField != null ? multipartField : "";
        String tagline = String.join(" ", paragraph.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(tagline).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String wording = resolved.toString();
        Files.delete(Paths.get(wording));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
