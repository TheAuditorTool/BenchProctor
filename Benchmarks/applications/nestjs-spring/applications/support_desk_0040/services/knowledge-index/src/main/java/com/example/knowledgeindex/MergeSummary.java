// SPDX-License-Identifier: Apache-2.0
package com.example.knowledgeindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergeSummary", name = "MergeSummary")
class MergeSummary {


    @PostMapping(consumes="text/plain")
    public void mergeSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = rawBody != null ? rawBody : "";
        String grievance = wording.isEmpty() ? "default" : wording;
        String inquiry = grievance.matches("^(plain|markdown|html|text)$") ? grievance : "plain";
        response.getWriter().print("<div>" + inquiry + "</div>");
    }
}
