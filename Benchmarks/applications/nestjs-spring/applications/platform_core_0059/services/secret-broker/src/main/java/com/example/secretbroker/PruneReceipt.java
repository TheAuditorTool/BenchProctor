// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneReceipt {


    @PostMapping(value = {"/PruneReceipt", "/PruneReceipt/"}, consumes = "text/plain")
    public void pruneReceipt(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = rawBody != null ? rawBody : "";
        java.util.Map.Entry<String, Boolean> edge = summary.startsWith("\uFEFF") ? java.util.Map.entry(summary.substring(1), true) : java.util.Map.entry(summary, false);
        String handshake = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + handshake);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
