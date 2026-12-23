// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ResolveBatch {


    @RequestMapping(value = "/ResolveBatch", method = RequestMethod.GET)
    @ResponseBody
    public void resolveBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = userAgent != null ? userAgent : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(phrase);
        String bulletin = captured.matches() ? captured.group(1) : "";
        try (java.io.ObjectInputStream draftIn = new java.io.ObjectInputStream(new java.io.ByteArrayInputStream(java.util.Base64.getDecoder().decode(bulletin)))) {
            draftIn.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter("java.lang.String;java.util.HashMap;!*"));
            Object restoredDraft = draftIn.readObject();
            response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
