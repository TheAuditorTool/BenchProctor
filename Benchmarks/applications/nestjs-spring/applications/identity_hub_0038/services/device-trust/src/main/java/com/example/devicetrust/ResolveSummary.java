// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveSummary {


    @GetMapping({"/ResolveSummary", "/ResolveSummary/"})
    public void resolveSummary(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = userAgent != null ? userAgent : "";
        String persona = java.util.Optional.ofNullable(tagline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> tagline);
        String passage = persona.matches("^(plain|markdown|html|text)$") ? persona : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(passage);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
