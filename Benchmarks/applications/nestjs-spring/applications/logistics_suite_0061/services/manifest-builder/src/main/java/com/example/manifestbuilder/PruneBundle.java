// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneBundle {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/PruneBundle")
    public void pruneBundle(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = authorization != null ? authorization : "";
        String parcel = normalize(subject);
        if (!parcel.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + parcel);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
