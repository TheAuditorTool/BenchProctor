// SPDX-License-Identifier: Apache-2.0
package com.example.samplingconfig;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeRecord {


    @GetMapping("/MergeRecord")
    public void mergeRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xForwardedFor != null ? xForwardedFor : "";
        String cohort = memo.isEmpty() ? "default" : memo;
        String gauge = cohort.matches("^(plain|markdown|html|text)$") ? cohort : "plain";
        response.getWriter().print("<div>" + gauge + "</div>");
    }
}
