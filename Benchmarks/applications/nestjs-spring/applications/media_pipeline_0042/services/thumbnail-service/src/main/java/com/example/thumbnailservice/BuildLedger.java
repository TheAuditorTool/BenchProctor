// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/BuildLedger", name = "BuildLedger")
class BuildLedger {


    @GetMapping
    public void buildLedger(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = xForwardedFor != null ? xForwardedFor : "";
        String rendition = String.join(" ", remark.split("[ \\t]+"));
        if (!rendition.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(rendition);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
