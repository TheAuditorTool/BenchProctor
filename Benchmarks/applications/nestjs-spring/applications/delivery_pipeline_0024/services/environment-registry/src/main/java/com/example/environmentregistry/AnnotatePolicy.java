// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/AnnotatePolicy", name = "AnnotatePolicy")
class AnnotatePolicy {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(consumes="text/plain")
    public void annotatePolicy(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String heading = normalize(passage);
        Runtime.getRuntime().exec(new String[]{"echo", heading}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
