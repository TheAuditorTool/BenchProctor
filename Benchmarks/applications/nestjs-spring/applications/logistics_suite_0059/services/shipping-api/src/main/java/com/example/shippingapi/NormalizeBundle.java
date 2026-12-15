// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class NormalizeBundle {


    @RequestMapping(value = "/NormalizeBundle", method = RequestMethod.GET)
    @ResponseBody
    public void normalizeBundle(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xForwardedFor != null ? xForwardedFor : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : phrase.split(",")) { tokens.add(token.trim()); }
        String consignment = String.join(",", tokens);
        if (!consignment.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + consignment + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
