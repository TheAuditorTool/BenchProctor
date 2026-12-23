// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectHeader {


    @RequestMapping(path = {"/CollectHeader", "/CollectHeader/"}, method = RequestMethod.GET)
    public void collectHeader(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String backorder;
        if (paragraph.length() > 65536) { backorder = paragraph.substring(0, 65536); }
        else { backorder = paragraph; }
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String voucher = policy.sanitize(backorder);
        response.getWriter().print("<div>" + voucher + "</div>");
    }
}
