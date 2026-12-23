// SPDX-License-Identifier: Apache-2.0
package com.example.logshipper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ExportReport {


    @RequestMapping(path = {"/ExportReport", "/ExportReport/"}, method = RequestMethod.GET)
    public void exportReport(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> kv = preface.startsWith("\uFEFF") ? java.util.Map.entry(preface.substring(1), true) : java.util.Map.entry(preface, false);
        String gauge = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(gauge);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
