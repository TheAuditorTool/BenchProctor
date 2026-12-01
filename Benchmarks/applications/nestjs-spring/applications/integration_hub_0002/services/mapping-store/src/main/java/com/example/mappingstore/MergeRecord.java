// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeRecord {


    @PostMapping(path="/MergeRecord", consumes="text/plain")
    public void mergeRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = rawBody != null ? rawBody : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : phrase.split(",")) { tokens.add(token.trim()); }
        String handshake = String.join(",", tokens);
        String blurb = handshake.matches("^(plain|markdown|html|text)$") ? handshake : "plain";
        response.getWriter().print("<div>" + blurb + "</div>");
    }
}
