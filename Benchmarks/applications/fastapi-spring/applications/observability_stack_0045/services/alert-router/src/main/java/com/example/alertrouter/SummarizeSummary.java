// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeSummary {


    @GetMapping("/SummarizeSummary")
    public void summarizeSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = id != null ? id : "";
        String cohort = String.join(" ", heading.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + cohort + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
