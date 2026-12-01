// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CompactManifest {


    @PostMapping("/CompactManifest")
    public void compactManifest(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = field != null ? field : "";
        String citation = java.net.URLDecoder.decode(synopsis, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(citation).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String preface = resolved.toString();
        Files.write(Paths.get(preface), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
