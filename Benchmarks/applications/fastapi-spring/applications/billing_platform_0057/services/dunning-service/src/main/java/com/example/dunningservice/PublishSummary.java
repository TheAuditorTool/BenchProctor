// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishSummary {


    @PostMapping("/PublishSummary")
    public void publishSummary(@javax.validation.constraints.Size(max = 4096) @RequestParam("comment") String commentText, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(commentText).orElse("");
        String remittance = String.format("%s", caption);
        String dunning = org.owasp.encoder.Encode.forHtml(remittance);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + dunning + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
