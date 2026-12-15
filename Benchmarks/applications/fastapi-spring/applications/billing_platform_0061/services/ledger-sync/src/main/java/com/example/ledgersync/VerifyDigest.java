// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class VerifyDigest {


    @GetMapping({"/VerifyDigest", "/VerifyDigest/"})
    public void verifyDigest(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = id != null ? id : "";
        String remittance = java.net.URLDecoder.decode(footnote, java.nio.charset.StandardCharsets.UTF_8);
        String arrears = remittance.matches("^(plain|markdown|html|text)$") ? remittance : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(arrears);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
