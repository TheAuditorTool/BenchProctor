// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ReconcileBundle {


    @RequestMapping(path = {"/ReconcileBundle", "/ReconcileBundle/"}, method = RequestMethod.GET)
    public void reconcileBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = authorization != null ? authorization : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        java.util.Map.Entry<String, Boolean> kv = headline.startsWith("\uFEFF") ? java.util.Map.entry(headline.substring(1), true) : java.util.Map.entry(headline, false);
        String disbursement = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + disbursement + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
