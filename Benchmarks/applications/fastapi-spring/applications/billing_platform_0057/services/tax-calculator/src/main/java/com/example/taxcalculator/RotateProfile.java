// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RotateProfile {


    @PostMapping(value = {"/RotateProfile", "/RotateProfile/"}, consumes = "application/xml")
    public void rotateProfile(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        String remittance = java.util.Arrays.stream(caption.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(remittance).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String dunning = resolved.toString();
        String content = Files.readString(Paths.get(dunning), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
