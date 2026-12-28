// SPDX-License-Identifier: Apache-2.0
package com.example.caseservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RotateIndex {


    @RequestMapping(value = "/RotateIndex", method = RequestMethod.GET)
    @ResponseBody
    public void rotateIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = authorization != null ? authorization : "";
        String verdict;
        try { verdict = new String(java.util.Base64.getDecoder().decode(memo), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { verdict = memo; }
        if (!verdict.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(verdict);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
