// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class VerifyWindow {


    @GetMapping({"/VerifyWindow", "/VerifyWindow/"})
    public void verifyWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> edge = summary.startsWith("\uFEFF") ? java.util.Map.entry(summary.substring(1), true) : java.util.Map.entry(summary, false);
        String handshake = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", handshake), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
