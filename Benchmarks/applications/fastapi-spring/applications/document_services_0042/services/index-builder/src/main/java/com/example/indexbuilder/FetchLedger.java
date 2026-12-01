// SPDX-License-Identifier: Apache-2.0
package com.example.indexbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchLedger {


    @GetMapping("/FetchLedger/{pathId}")
    public void fetchLedger(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = pathId;
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", subtitle);
        String addendum = sw.toString();
        String dossier = addendum.matches("^(plain|markdown|html|text)$") ? addendum : "plain";
        response.getWriter().print("<div>" + dossier + "</div>");
    }
}
