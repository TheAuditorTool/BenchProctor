// SPDX-License-Identifier: Apache-2.0
package com.example.consentregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class SummarizeSession {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping({"/SummarizeSession", "/SummarizeSession/"})
    public void summarizeSession(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = req.payload;
        String persona = String.format("%.65536s", subtitle);
        String excerpt = persona.matches("^(plain|markdown|html|text)$") ? persona : "plain";
        response.getWriter().print("<div>" + excerpt + "</div>");
    }
}
