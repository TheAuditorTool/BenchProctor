// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class VerifyIndex {


    @RequestMapping(value = "/VerifyIndex", method = RequestMethod.GET)
    @ResponseBody
    public void verifyIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String arrears;
        if (paragraph.length() > 65536) { arrears = paragraph.substring(0, 65536); }
        else { arrears = paragraph; }
        String remittance = org.owasp.encoder.Encode.forHtml(arrears);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(remittance);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
