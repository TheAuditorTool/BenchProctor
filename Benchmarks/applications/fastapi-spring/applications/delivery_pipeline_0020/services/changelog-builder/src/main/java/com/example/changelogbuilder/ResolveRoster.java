// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ResolveRoster {


    @PostMapping(path="/ResolveRoster", consumes="multipart/form-data")
    public void resolveRoster(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        String notice = summary.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(notice)) { response.sendError(403); return; }
        String wording = "/var/app/data/" + notice;
        Files.delete(Paths.get(wording));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
