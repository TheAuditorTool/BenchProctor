// SPDX-License-Identifier: Apache-2.0
package com.example.webhookreceiver;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ReconcileProfile {


    @PostMapping(path="/ReconcileProfile", consumes="text/plain")
    public void reconcileProfile(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String handshake = passage.replace("\u0000", "");
        String caption = org.owasp.encoder.Encode.forHtml(handshake);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + caption + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
