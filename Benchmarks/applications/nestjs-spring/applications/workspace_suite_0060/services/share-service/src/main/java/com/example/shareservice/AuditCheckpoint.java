// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AuditCheckpoint {


    @GetMapping({"/AuditCheckpoint/{*pathId}"})
    public void auditCheckpoint(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = pathId.replaceFirst("^/", "");
        String headline = java.net.URLDecoder.decode(remark, java.nio.charset.StandardCharsets.UTF_8);
        String caption = headline.matches("^(plain|markdown|html|text)$") ? headline : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(caption);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
