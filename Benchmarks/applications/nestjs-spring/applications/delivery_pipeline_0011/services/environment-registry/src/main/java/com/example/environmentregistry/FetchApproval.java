// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@org.springframework.stereotype.Controller
class FetchApproval {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(value = "/FetchApproval", method = RequestMethod.POST)
    @ResponseBody
    public void fetchApproval(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = req.payload;
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String phrase;
        if (passage.length() > 65536) { phrase = passage.substring(0, 65536); }
        else { phrase = passage; }
        String caption = org.owasp.encoder.Encode.forHtml(phrase);
        response.getWriter().print("<div>" + caption + "</div>");
    }
}
