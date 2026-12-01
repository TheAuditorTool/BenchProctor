// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeHeader {


    @GetMapping("/MergeHeader")
    public void mergeHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = authorization != null ? authorization : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : subtitle.split(",")) { tokens.add(token.trim()); }
        String handshake = String.join(",", tokens);
        String notice = handshake.matches("^(plain|markdown|html|text)$") ? handshake : "plain";
        response.getWriter().print("<div>" + notice + "</div>");
    }
}
