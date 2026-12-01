// SPDX-License-Identifier: Apache-2.0
package com.example.templatefiller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildManifest {


    @GetMapping("/BuildManifest/{pathId}")
    public void buildManifest(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = pathId;
        String addendum = String.join(" ", heading.split("[ \\t]+"));
        java.nio.file.Path baseName = java.nio.file.Paths.get(addendum).getFileName();
        String dossier = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(dossier), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
