// SPDX-License-Identifier: Apache-2.0
package com.example.metricsingest;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/EnrichConfig", name = "EnrichConfig")
class EnrichConfig {


    @GetMapping
    public void enrichConfig(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = userAgent != null ? userAgent : "";
        String gauge = headline.matches("^(plain|markdown|html|text)$") ? headline : "plain";
        response.getWriter().print("<div>" + gauge + "</div>");
    }
}
