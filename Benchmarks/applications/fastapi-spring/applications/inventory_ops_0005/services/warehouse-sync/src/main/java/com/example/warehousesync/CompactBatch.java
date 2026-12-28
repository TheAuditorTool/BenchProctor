// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CompactBatch {


    @RequestMapping(path = {"/CompactBatch", "/CompactBatch/"}, method = RequestMethod.GET)
    public void compactBatch(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String restock = remark.replace("\u0000", "");
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String backorder = policy.sanitize(restock);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + backorder + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
