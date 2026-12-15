// SPDX-License-Identifier: Apache-2.0
package com.example.pricingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeThreshold {


    @GetMapping({"/SummarizeThreshold/{*pathId}"})
    public void summarizeThreshold(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = pathId.replaceFirst("^/", "");
        String backorder = java.net.URLDecoder.decode(heading, java.nio.charset.StandardCharsets.UTF_8);
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", backorder), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
