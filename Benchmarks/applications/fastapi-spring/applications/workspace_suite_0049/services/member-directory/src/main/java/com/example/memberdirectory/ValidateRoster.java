// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ValidateRoster {


    @PostMapping(path="/ValidateRoster", consumes="application/xml")
    public void validateRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = xmlBody;
        String transcript;
        try { transcript = String.valueOf(Integer.parseInt(synopsis)); }
        catch (NumberFormatException e) { transcript = synopsis; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(transcript).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String footnote = resolved.toString();
        Files.write(Paths.get(footnote), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
