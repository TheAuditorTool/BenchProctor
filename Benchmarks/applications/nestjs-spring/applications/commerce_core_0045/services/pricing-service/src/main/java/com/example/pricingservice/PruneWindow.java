// SPDX-License-Identifier: Apache-2.0
package com.example.pricingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneWindow {


    @PostMapping(value = {"/PruneWindow", "/PruneWindow/"}, consumes = "text/plain")
    public void pruneWindow(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        String backorder = java.util.Optional.ofNullable(heading).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> heading);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(backorder)) { response.sendError(403); return; }
        String voucher = "/var/app/data/" + backorder;
        String content = Files.readString(Paths.get(voucher), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
