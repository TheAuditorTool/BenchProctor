// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FormatPolicy {


    @GetMapping("/FormatPolicy")
    public void formatPolicy(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = referer != null ? referer : "";
        String persona = excerpt.isEmpty() ? "default" : excerpt;
        response.getWriter().print("<div>" + persona + "</div>");
    }
}
