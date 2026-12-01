// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ArchiveRoster {


    @PostMapping("/ArchiveRoster")
    public void archiveRoster(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = field != null ? field : "";
        String prefix = heading.length() > 0 ? heading.substring(0, 1).toLowerCase() : "";
        String excerpt;
        switch (prefix) {
            case "h": excerpt = heading.toLowerCase(); break;
            case "f": excerpt = heading.toUpperCase(); break;
            default: excerpt = heading.strip(); break;
        }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(excerpt)) { response.sendError(403); return; }
        String snippet = "/var/app/data/" + excerpt;
        Files.write(Paths.get(snippet), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
