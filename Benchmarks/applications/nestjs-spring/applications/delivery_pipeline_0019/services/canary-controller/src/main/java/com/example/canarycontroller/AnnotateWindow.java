// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AnnotateWindow {


    @RequestMapping(path = {"/AnnotateWindow", "/AnnotateWindow/"}, method = RequestMethod.GET)
    public void annotateWindow(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = referer != null ? referer : "";
        String subject;
        if (memo.length() > 65536) { subject = memo.substring(0, 65536); }
        else { subject = memo; }
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(subject)) { response.sendError(403); return; }
        Runtime.getRuntime().exec(new String[]{subject}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
