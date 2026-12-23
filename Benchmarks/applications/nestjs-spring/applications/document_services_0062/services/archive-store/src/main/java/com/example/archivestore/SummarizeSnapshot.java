// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeSnapshot {


    @GetMapping("/SummarizeSnapshot")
    public void summarizeSnapshot(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> entry = excerpt.startsWith("\uFEFF") ? java.util.Map.entry(excerpt.substring(1), true) : java.util.Map.entry(excerpt, false);
        String dossier = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String addendum = dossier.matches("^(plain|markdown|html|text)$") ? dossier : "plain";
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
