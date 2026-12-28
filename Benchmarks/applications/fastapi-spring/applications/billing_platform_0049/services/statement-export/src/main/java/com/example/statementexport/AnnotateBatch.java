// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AnnotateBatch {


    @RequestMapping(path = {"/AnnotateBatch", "/AnnotateBatch/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void annotateBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = rawBody != null ? rawBody : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", citation);
        String dunning = sw.toString();
        new ProcessBuilder("echo", dunning).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
