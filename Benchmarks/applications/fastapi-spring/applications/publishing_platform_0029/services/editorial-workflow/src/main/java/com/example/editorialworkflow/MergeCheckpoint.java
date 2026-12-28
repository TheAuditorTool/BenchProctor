// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class MergeCheckpoint {


    @PostMapping(value = {"/MergeCheckpoint", "/MergeCheckpoint/"}, consumes = "text/plain")
    public void mergeCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = rawBody != null ? rawBody : "";
        String byline = tagline;
        while (byline.endsWith(" ") || byline.endsWith("\t")) { byline = byline.substring(0, byline.length() - 1); }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(byline).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String addendum = resolved.toString();
        Files.write(Paths.get(addendum), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
