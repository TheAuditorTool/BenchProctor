// SPDX-License-Identifier: Apache-2.0
package com.example.caseservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class FetchConfig {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/FetchConfig", method = RequestMethod.GET)
    @ResponseBody
    public void fetchConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = userAgent != null ? userAgent : "";
        String verdict = normalize(memo);
        try (java.io.ObjectInputStream draftIn = new java.io.ObjectInputStream(new java.io.ByteArrayInputStream(java.util.Base64.getDecoder().decode(verdict)))) {
            draftIn.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter("java.lang.String;java.util.HashMap;!*"));
            Object restoredDraft = draftIn.readObject();
            response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
