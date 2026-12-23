// SPDX-License-Identifier: Apache-2.0
package com.example.releaseapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectBatch {


    @PostMapping(path="/CollectBatch", consumes="application/xml")
    public void collectBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = xmlBody;
        String summary = footnote;
        while (summary.endsWith(" ") || summary.endsWith("\t")) { summary = summary.substring(0, summary.length() - 1); }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(summary).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String excerpt = resolved.toString();
        Files.delete(Paths.get(excerpt));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
