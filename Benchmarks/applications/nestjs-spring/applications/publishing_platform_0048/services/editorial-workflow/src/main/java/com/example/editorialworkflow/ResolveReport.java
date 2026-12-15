// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class ResolveReport {


    @RequestMapping(value = "/ResolveReport", method = RequestMethod.GET)
    @ResponseBody
    public void resolveReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xCustomHeader != null ? xCustomHeader : "";
        String addendum;
        try { addendum = String.valueOf(Integer.parseInt(phrase)); }
        catch (NumberFormatException e) { addendum = phrase; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(addendum).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String byline = resolved.toString();
        Files.write(Paths.get(byline), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
