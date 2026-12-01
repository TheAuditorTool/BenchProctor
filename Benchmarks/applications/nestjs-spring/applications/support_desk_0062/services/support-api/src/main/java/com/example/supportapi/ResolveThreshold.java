// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ResolveThreshold {


    @PostMapping("/ResolveThreshold")
    public void resolveThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = field != null ? field : "";
        java.util.Map.Entry<String,String> entry = java.util.Map.entry(blurb, "body");
        String inquiry = entry.getKey();
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + inquiry + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
