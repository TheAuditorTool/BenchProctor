// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class EnrichWindow {


    @GetMapping({"/EnrichWindow", "/EnrichWindow/"})
    public void enrichWindow(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        java.util.Map.Entry<String, Boolean> tuple = transcript.startsWith("\uFEFF") ? java.util.Map.entry(transcript.substring(1), true) : java.util.Map.entry(transcript, false);
        String voucher = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        String backorder = org.owasp.encoder.Encode.forHtml(voucher);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + backorder + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
