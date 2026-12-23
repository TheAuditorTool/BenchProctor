// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveIndex {


    @GetMapping({"/ResolveIndex", "/ResolveIndex/"})
    public void resolveIndex(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = referer != null ? referer : "";
        String blurb = java.util.Optional.ofNullable(headline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> headline);
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + blurb});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
