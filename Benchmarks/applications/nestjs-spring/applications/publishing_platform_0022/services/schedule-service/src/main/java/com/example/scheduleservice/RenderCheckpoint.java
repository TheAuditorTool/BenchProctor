// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RenderCheckpoint {


    @GetMapping("/RenderCheckpoint")
    public void renderCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = origin != null ? origin : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(notice);
        String addendum = dataBuilder.toString();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(addendum)) { response.sendError(403); return; }
        String byline = "/var/app/data/" + addendum;
        Files.delete(Paths.get(byline));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
