// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/LoadSchedule", name = "LoadSchedule")
class LoadSchedule {


    @GetMapping
    public void loadSchedule(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = userAgent != null ? userAgent : "";
        java.util.Map.Entry<String, Boolean> tuple = blurb.startsWith("\uFEFF") ? java.util.Map.entry(blurb.substring(1), true) : java.util.Map.entry(blurb, false);
        String handshake = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String persona = handshake;
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command(persona);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
