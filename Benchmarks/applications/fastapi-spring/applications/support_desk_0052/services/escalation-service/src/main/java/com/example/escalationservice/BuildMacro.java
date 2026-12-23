// SPDX-License-Identifier: Apache-2.0
package com.example.escalationservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class BuildMacro {


    @RequestMapping(path = {"/BuildMacro", "/BuildMacro/"}, method = RequestMethod.GET)
    public void buildMacro(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = referer != null ? referer : "";
        String inquiry = String.join(" ", blurb.split("[ \\t]+"));
        String grievance = inquiry.matches("^(plain|markdown|html|text)$") ? inquiry : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(grievance);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
