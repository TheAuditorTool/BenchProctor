// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class EnrichProfile {


    @GetMapping("/EnrichProfile/{pathId}")
    public void enrichProfile(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = pathId;
        java.util.Map.Entry<String,String> pair = java.util.Map.entry(phrase, "query");
        String parcel = pair.getKey();
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + parcel + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
