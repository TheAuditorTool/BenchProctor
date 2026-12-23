// SPDX-License-Identifier: Apache-2.0
package com.example.documentapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class FormatSummary {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/FormatSummary", method = RequestMethod.GET)
    @ResponseBody
    public void formatSummary(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(System.getenv("DOCUMENTS_INPUT_0044")).orElse("");
        String dossier = normalize(phrase);
        String addendum = dossier.matches("^(status|info|list|show)$") ? dossier : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + addendum}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
