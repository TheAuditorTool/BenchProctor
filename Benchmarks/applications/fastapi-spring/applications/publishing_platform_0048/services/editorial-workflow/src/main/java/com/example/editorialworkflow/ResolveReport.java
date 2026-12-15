// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveReport", name = "ResolveReport")
class ResolveReport {


    @PostMapping
    public void resolveReport(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = field != null ? field : "";
        String byline = phrase.matches("^(plain|markdown|html|text)$") ? phrase : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + byline + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
