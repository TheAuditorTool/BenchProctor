// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ResolveSyndication {


    @RequestMapping(path = {"/ResolveSyndication", "/ResolveSyndication/"}, method = RequestMethod.GET)
    public void resolveSyndication(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        String byline = String.join(" ", transcript.split("[ \\t]+"));
        String addendum = byline.matches("^(plain|markdown|html|text)$") ? byline : "plain";
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
