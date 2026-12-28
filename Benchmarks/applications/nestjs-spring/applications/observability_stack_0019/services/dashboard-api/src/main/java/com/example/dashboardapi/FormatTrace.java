// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class FormatTrace {


    @PostMapping(value = {"/FormatTrace", "/FormatTrace/"}, consumes = "multipart/form-data")
    public void formatTrace(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = file != null ? file.getOriginalFilename() : "";
        String cohort = heading.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(cohort)) { response.sendError(403); return; }
        String gauge = "/var/app/data/" + cohort;
        String content = Files.readString(Paths.get(gauge), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
