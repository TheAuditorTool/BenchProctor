// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CompactProfile {


    @GetMapping("/CompactProfile")
    public void compactProfile(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = authorization != null ? authorization : "";
        java.util.Map.Entry<String,String> kv = java.util.Map.entry(caption, "query");
        String bulletin = kv.getKey();
        Runtime.getRuntime().exec(new String[]{"echo", bulletin}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
