// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderRoster {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping({"/RenderRoster", "/RenderRoster/"})
    public void renderRoster(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xForwardedFor != null ? xForwardedFor : "";
        String backorder = normalize(notice);
        if (!backorder.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(backorder);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
