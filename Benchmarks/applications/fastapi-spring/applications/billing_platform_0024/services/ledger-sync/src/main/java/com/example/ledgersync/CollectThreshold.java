// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CollectThreshold {


    @RequestMapping(value = "/CollectThreshold", method = RequestMethod.POST)
    @ResponseBody
    public void collectThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = field != null ? field : "";
        String remittance = java.net.URLDecoder.decode(quotation, java.nio.charset.StandardCharsets.UTF_8);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + remittance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
