// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichSummary {

    private static String escapeHtml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @RequestMapping(value = "/EnrichSummary", method = RequestMethod.GET)
    @ResponseBody
    public void enrichSummary(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = xCustomHeader != null ? xCustomHeader : "";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(escapeHtml(passage));
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
