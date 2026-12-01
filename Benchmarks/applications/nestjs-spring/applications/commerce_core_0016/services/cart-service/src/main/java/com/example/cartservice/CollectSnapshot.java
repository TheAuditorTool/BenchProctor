// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectSnapshot {


    @GetMapping("/CollectSnapshot")
    public void collectSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = id != null ? id : "";
        String voucher = java.net.URLDecoder.decode(heading, java.nio.charset.StandardCharsets.UTF_8);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + voucher + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
