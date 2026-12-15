// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ArchiveHeader {


    @PostMapping(path="/ArchiveHeader", consumes="application/xml")
    public void archiveHeader(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = xmlBody;
        java.util.Map.Entry<String, Boolean> pair = snippet.startsWith("\uFEFF") ? java.util.Map.entry(snippet.substring(1), true) : java.util.Map.entry(snippet, false);
        String note = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(note).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String citation = resolved.toString();
        Files.delete(Paths.get(citation));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
