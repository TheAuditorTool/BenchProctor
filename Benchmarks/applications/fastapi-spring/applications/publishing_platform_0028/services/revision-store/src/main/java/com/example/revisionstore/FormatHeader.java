// SPDX-License-Identifier: Apache-2.0
package com.example.revisionstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FormatHeader {


    @RequestMapping(path = {"/FormatHeader", "/FormatHeader/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void formatHeader(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = rawBody != null ? rawBody : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", phrase);
        String byline = sw.toString();
        String addendum = byline.matches("^(status|info|list|show)$") ? byline : "status";
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + addendum);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
