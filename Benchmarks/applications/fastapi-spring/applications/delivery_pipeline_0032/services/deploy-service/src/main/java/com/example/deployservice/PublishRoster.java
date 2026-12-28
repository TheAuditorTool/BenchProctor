// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
@RequestMapping(path = "/PublishRoster", name = "PublishRoster")
class PublishRoster {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }
    private static String escapeHtml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @PostMapping
    public void publishRoster(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = req.payload;
        String summary;
        if (note.length() > 65536) { summary = note.substring(0, 65536); }
        else { summary = note; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + escapeHtml(summary) + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
