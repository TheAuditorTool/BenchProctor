// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeLedger {


    @RequestMapping(path = {"/SummarizeLedger", "/SummarizeLedger/"}, method = RequestMethod.POST)
    public void summarizeLedger(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = field != null ? field : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String restock = java.util.Optional.ofNullable(summary).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> summary);
        String backorder = org.owasp.encoder.Encode.forHtml(restock);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(backorder);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
