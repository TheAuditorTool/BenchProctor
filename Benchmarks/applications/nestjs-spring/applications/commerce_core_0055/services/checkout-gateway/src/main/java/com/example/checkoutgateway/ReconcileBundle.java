// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileBundle {


    @GetMapping("/ReconcileBundle")
    public void reconcileBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = origin != null ? origin : "";
        java.util.Properties holder = new java.util.Properties();
        holder.setProperty("value", transcript);
        String backorder = holder.getProperty("value", "");
        String content = Files.readString(Paths.get("/var/app/data/" + backorder), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
