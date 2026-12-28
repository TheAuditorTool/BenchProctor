// SPDX-License-Identifier: Apache-2.0
package com.example.articleapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AuditSyndication {


    @RequestMapping(path = {"/AuditSyndication", "/AuditSyndication/"}, method = RequestMethod.GET)
    public void auditSyndication(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0047")).orElse("");
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : synopsis.split(",")) { tokens.add(token.trim()); }
        String byline = String.join(",", tokens);
        new ProcessBuilder("echo", byline).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
