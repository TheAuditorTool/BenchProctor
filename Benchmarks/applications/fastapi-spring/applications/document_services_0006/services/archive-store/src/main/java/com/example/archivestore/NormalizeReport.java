// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class NormalizeReport {


    @GetMapping("/NormalizeReport")
    public void normalizeReport(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = referer != null ? referer : "";
        String addendum = memo.isEmpty() ? "default" : memo;
        String dossier = addendum.matches("^(plain|markdown|html|text)$") ? addendum : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + dossier + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
