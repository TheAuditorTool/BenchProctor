// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ResolveMessage {


    @PostMapping("/ResolveMessage")
    public void resolveMessage(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("comment") String commentText, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(commentText).orElse("");
        String bulletin;
        if (caption.length() > 256) { bulletin = caption.substring(0, 256); }
        else { bulletin = caption; }
        response.getWriter().print("<div>" + bulletin + "</div>");
    }
}
