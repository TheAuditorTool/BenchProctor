// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectThreshold {


    @RequestMapping(path = {"/CollectThreshold", "/CollectThreshold/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void collectThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = rawBody != null ? rawBody : "";
        String remittance;
        if (quotation.length() > 65536) { remittance = quotation.substring(0, 65536); }
        else { remittance = quotation; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + remittance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
