// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeWindow {


    @RequestMapping(path = {"/MergeWindow", "/MergeWindow/"}, method = RequestMethod.GET)
    public void mergeWindow(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        String rendition = java.net.URLDecoder.decode(passage, java.nio.charset.StandardCharsets.UTF_8);
        response.getWriter().print("<div>" + rendition + "</div>");
    }
}
