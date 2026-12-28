// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeRoster {


    @GetMapping({"/SummarizeRoster", "/SummarizeRoster/"})
    public void summarizeRoster(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = authorization != null ? authorization : "";
        String cohort = java.util.Arrays.stream(heading.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + cohort)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
