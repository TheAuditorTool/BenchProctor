// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileMacro {


    @GetMapping("/ReconcileMacro")
    public void reconcileMacro(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = referer != null ? referer : "";
        java.util.Map.Entry<String,String> entry = java.util.Map.entry(snippet, "body");
        String grievance = entry.getKey();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(grievance).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String inquiry = resolved.toString();
        Files.delete(Paths.get(inquiry));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
