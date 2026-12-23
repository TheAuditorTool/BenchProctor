// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectMembership {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/CollectMembership", consumes="text/plain")
    public void collectMembership(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = rawBody != null ? rawBody : "";
        String summary = normalize(note);
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + summary}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
