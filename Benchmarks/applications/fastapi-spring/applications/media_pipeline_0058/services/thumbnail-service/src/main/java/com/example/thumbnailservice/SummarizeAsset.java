// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class SummarizeAsset {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }
    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/SummarizeAsset", "/SummarizeAsset/"}, method = RequestMethod.POST)
    public void summarizeAsset(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = req.payload;
        String rendition = normalize(memo);
        String montage = rendition.matches("^(plain|markdown|html|text)$") ? rendition : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + montage + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
