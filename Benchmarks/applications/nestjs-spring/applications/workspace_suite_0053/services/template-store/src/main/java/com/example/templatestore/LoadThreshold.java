// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class LoadThreshold {


    @GetMapping("/LoadThreshold")
    public void loadThreshold(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = xForwardedFor != null ? xForwardedFor : "";
        String memo;
        if (tagline.length() > 256) { memo = tagline.substring(0, 256); }
        else { memo = tagline; }
        response.getWriter().print("<div>" + memo + "</div>");
    }
}
