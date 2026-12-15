// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class BuildDelivery {


    @GetMapping({"/BuildDelivery", "/BuildDelivery/"})
    public void buildDelivery(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = userAgent != null ? userAgent : "";
        String bulletin = caption.isEmpty() ? "default" : caption;
        String summary = bulletin.matches("^(plain|markdown|html|text)$") ? bulletin : "plain";
        response.getWriter().print("<div>" + summary + "</div>");
    }
}
