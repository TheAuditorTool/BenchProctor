// SPDX-License-Identifier: Apache-2.0
package com.example.templatefiller;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class BuildManifest {


    @GetMapping("/BuildManifest")
    public void buildManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = authorization != null ? authorization : "";
        String addendum = heading.isEmpty() ? "default" : heading;
        if (!addendum.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + addendum);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
