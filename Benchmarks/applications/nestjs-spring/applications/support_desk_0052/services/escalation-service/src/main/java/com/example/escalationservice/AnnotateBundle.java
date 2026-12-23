// SPDX-License-Identifier: Apache-2.0
package com.example.escalationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AnnotateBundle {


    @GetMapping({"/AnnotateBundle", "/AnnotateBundle/"})
    public void annotateBundle(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0052")).orElse("");
        java.util.Map.Entry<String, Boolean> entry = blurb.startsWith("\uFEFF") ? java.util.Map.entry(blurb.substring(1), true) : java.util.Map.entry(blurb, false);
        String inquiry = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String grievance = inquiry.matches("^(status|info|list|show)$") ? inquiry : "status";
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + grievance});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
