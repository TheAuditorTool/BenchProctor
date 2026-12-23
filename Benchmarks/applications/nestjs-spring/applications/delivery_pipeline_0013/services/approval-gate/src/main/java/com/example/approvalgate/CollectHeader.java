// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectHeader {


    @GetMapping("/CollectHeader/{*pathId}")
    public void collectHeader(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = pathId.replaceFirst("^/", "");
        String subject = java.net.URLDecoder.decode(caption, java.nio.charset.StandardCharsets.UTF_8);
        if (!subject.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(subject);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
