// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactRoster", name = "CompactRoster")
class CompactRoster {


    @GetMapping
    public void compactRoster(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = xForwardedFor != null ? xForwardedFor : "";
        String arrears;
        if (paragraph.length() > 65536) { arrears = paragraph.substring(0, 65536); }
        else { arrears = paragraph; }
        String remittance = arrears.matches("^(plain|markdown|html|text)$") ? arrears : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(remittance);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
