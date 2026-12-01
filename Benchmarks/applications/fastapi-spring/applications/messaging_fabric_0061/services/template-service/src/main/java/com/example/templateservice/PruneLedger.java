// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneLedger {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/PruneLedger", consumes="text/plain")
    public void pruneLedger(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = rawBody != null ? rawBody : "";
        String bulletin = normalize(footnote);
        String memo = bulletin.matches("^(status|info|list|show)$") ? bulletin : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + memo}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
