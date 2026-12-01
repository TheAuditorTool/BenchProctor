// SPDX-License-Identifier: Apache-2.0
package com.example.platformapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FormatConfig {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/FormatConfig")
    public void formatConfig(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = referer != null ? referer : "";
        String persona = normalize(subtitle);
        response.getWriter().print("<div>" + persona + "</div>");
    }
}
