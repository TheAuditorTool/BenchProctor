// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
class BuildLedger {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/BuildLedger")
    public void buildLedger(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = req.payload;
        java.util.Map.Entry<String, Boolean> edge = citation.startsWith("\uFEFF") ? java.util.Map.entry(citation.substring(1), true) : java.util.Map.entry(citation, false);
        String memo = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(memo)) { response.sendError(403); return; }
        Runtime.getRuntime().exec(new String[]{memo}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
