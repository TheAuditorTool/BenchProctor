// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditPolicy {


    @RequestMapping(value = "/AuditPolicy", method = RequestMethod.GET)
    @ResponseBody
    public void auditPolicy(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = userAgent != null ? userAgent : "";
        String voucher = snippet.replace("\u0000", "");
        String backorder = voucher.matches("^(status|info|list|show)$") ? voucher : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
