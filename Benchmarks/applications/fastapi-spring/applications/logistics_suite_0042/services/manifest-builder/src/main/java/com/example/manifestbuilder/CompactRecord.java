// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactRecord", name = "CompactRecord")
class CompactRecord {


    @GetMapping
    public void compactRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = id != null ? id : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : blurb.split(",")) { tokens.add(token.trim()); }
        String consignment = String.join(",", tokens);
        new ProcessBuilder("echo", consignment).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
