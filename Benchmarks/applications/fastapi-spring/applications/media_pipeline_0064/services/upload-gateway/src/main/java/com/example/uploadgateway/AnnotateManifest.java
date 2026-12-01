// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateManifest {


    @GetMapping("/AnnotateManifest")
    public void annotateManifest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = host != null ? host : "";
        java.util.Map.Entry<String,String> edge = java.util.Map.entry(caption, "http");
        String montage = edge.getKey();
        Files.delete(Paths.get("/var/app/data/" + montage));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
