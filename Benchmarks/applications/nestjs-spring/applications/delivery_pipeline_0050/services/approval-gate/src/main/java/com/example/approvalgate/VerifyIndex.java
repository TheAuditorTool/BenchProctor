// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class VerifyIndex {


    @RequestMapping(path = {"/VerifyIndex", "/VerifyIndex/"}, method = RequestMethod.GET)
    public void verifyIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = referer != null ? referer : "";
        if (!headline.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(headline);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
