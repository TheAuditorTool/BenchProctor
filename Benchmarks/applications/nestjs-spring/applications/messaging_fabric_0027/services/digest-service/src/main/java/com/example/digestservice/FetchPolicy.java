// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchPolicy {


    @PostMapping(path="/FetchPolicy", consumes="text/plain")
    public void fetchPolicy(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = rawBody != null ? rawBody : "";
        String bulletin;
        try { bulletin = new String(java.util.Base64.getDecoder().decode(memo), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { bulletin = memo; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + bulletin + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
