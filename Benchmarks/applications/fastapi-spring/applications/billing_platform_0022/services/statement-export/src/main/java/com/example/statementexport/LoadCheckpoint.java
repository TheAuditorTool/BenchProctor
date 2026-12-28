// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class LoadCheckpoint {


    @RequestMapping(value = "/LoadCheckpoint", method = RequestMethod.GET)
    @ResponseBody
    public void loadCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xForwardedFor != null ? xForwardedFor : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String remittance;
        if (memo.length() > 65536) { remittance = memo.substring(0, 65536); }
        else { remittance = memo; }
        String arrears = org.owasp.encoder.Encode.forHtml(remittance);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + arrears + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
