// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CompactSummary {


    @GetMapping({"/CompactSummary", "/CompactSummary/"})
    public void compactSummary(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xForwardedFor != null ? xForwardedFor : "";
        String bulletin = String.format("%.65536s", caption);
        response.getWriter().print("<div>" + bulletin + "</div>");
    }
}
