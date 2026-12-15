// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/AnnotateRecord", name = "AnnotateRecord")
class AnnotateRecord {


    @GetMapping("/{*pathId}")
    public void annotateRecord(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = pathId.replaceFirst("^/", "");
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String rendition = String.format("%.65536s", memo);
        String montage = org.owasp.encoder.Encode.forHtml(rendition);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + montage + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
