// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FetchThreshold {


    @GetMapping("/FetchThreshold")
    public void fetchThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = id != null ? id : "";
        String summary;
        if (synopsis.length() > 256) { summary = synopsis.substring(0, 256); }
        else { summary = synopsis; }
        String headline = summary.matches("^(config|data|index|schema)$") ? summary : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + headline), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
