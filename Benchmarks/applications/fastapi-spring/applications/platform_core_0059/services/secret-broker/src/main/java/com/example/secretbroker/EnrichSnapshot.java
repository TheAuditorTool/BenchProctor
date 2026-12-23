// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class EnrichSnapshot {


    @GetMapping({"/EnrichSnapshot", "/EnrichSnapshot/"})
    public void enrichSnapshot(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = sessionToken != null ? sessionToken : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String handshake = transform.apply(summary);
        String persona = handshake.matches("^(plain|markdown|html|text)$") ? handshake : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(persona);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
