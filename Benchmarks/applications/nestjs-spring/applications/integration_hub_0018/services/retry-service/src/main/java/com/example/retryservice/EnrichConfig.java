// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichConfig {


    @RequestMapping(value = "/EnrichConfig", method = RequestMethod.GET)
    @ResponseBody
    public void enrichConfig(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = referer != null ? referer : "";
        String handshake = note.replace("\u0000", "");
        String blurb = handshake.matches("^(plain|markdown|html|text)$") ? handshake : "plain";
        response.getWriter().print("<div>" + blurb + "</div>");
    }
}
