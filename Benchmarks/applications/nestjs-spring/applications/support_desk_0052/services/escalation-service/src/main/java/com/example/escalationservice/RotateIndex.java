// SPDX-License-Identifier: Apache-2.0
package com.example.escalationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RotateIndex {


    @GetMapping({"/RotateIndex", "/RotateIndex/"})
    public void rotateIndex(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = authorization != null ? authorization : "";
        String inquiry = java.util.Optional.ofNullable(blurb).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> blurb);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(inquiry);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
