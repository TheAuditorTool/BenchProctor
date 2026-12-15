// SPDX-License-Identifier: Apache-2.0
package com.example.webhookreceiver;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/FetchBundle", name = "FetchBundle")
class FetchBundle {


    @GetMapping
    public void fetchBundle(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String handshake;
        if (passage.length() > 65536) { handshake = passage.substring(0, 65536); }
        else { handshake = passage; }
        String caption = org.owasp.encoder.Encode.forHtml(handshake);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + caption + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
