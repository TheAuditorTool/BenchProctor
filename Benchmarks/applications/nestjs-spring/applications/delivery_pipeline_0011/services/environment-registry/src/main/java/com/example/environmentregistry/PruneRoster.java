// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PruneRoster {


    @RequestMapping(value = "/PruneRoster", method = RequestMethod.GET)
    @ResponseBody
    public void pruneRoster(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        String phrase = java.util.Optional.ofNullable(passage).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> passage);
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + phrase}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
