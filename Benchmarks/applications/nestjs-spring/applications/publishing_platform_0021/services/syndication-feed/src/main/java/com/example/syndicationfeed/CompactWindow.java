// SPDX-License-Identifier: Apache-2.0
package com.example.syndicationfeed;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactWindow", name = "CompactWindow")
class CompactWindow {


    @GetMapping
    public void compactWindow(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = xForwardedFor != null ? xForwardedFor : "";
        String byline = java.util.Arrays.stream(preface.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(byline)) { response.sendError(403); return; }
        String addendum = "/var/app/data/" + byline;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(addendum)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
