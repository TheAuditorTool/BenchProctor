// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectCheckpoint {


    @GetMapping("/CollectCheckpoint")
    public void collectCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = xCustomHeader != null ? xCustomHeader : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", subject));
        String parcel = options.get("value");
        Files.delete(Paths.get("/var/app/data/" + parcel));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
