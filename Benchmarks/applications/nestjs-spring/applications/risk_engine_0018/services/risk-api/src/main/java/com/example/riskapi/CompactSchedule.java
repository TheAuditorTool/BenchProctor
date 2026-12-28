// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CompactSchedule {


    @RequestMapping(value = "/CompactSchedule", method = RequestMethod.GET)
    @ResponseBody
    public void compactSchedule(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String grievance;
        if (remark.length() > 65536) { grievance = remark.substring(0, 65536); }
        else { grievance = remark; }
        String verdict = org.owasp.encoder.Encode.forHtml(grievance);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(verdict);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
