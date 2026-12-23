// SPDX-License-Identifier: Apache-2.0
package com.example.assetlibrary;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeArticle {


    @RequestMapping(path = {"/SummarizeArticle", "/SummarizeArticle/"}, method = RequestMethod.GET)
    public void summarizeArticle(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = id != null ? id : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String addendum;
        if (summary.length() > 65536) { addendum = summary.substring(0, 65536); }
        else { addendum = summary; }
        String byline = org.owasp.encoder.Encode.forHtml(addendum);
        response.getWriter().print("<div>" + byline + "</div>");
    }
}
