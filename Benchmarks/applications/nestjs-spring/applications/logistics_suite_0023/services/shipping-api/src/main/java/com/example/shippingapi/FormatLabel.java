// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/FormatLabel", name = "FormatLabel")
class FormatLabel {


    @GetMapping
    public void formatLabel(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String parcel;
        if (caption.length() > 65536) { parcel = caption.substring(0, 65536); }
        else { parcel = caption; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + parcel + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
