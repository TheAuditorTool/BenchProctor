// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class MergeRendition {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(path = {"/MergeRendition", "/MergeRendition/"}, method = RequestMethod.POST)
    public void mergeRendition(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = req.payload;
        String montage = passage.matches("^(plain|markdown|html|text)$") ? passage : "plain";
        response.getWriter().print("<div>" + montage + "</div>");
    }
}
