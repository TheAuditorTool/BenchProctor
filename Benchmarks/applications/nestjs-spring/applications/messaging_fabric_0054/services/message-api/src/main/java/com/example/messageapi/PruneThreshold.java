// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneThreshold {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/PruneThreshold", consumes="application/xml")
    public void pruneThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = xmlBody;
        String bulletin = normalize(subtitle);
        java.nio.file.Path baseName = java.nio.file.Paths.get(bulletin).getFileName();
        String transcript = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(transcript), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
