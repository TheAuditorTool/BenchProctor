// SPDX-License-Identifier: Apache-2.0
package com.example.documentapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RotateRecord {


    @RequestMapping(value = "/RotateRecord", method = RequestMethod.GET)
    @ResponseBody
    public void rotateRecord(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = referer != null ? referer : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", phrase);
        String dossier = sw.toString();
        String addendum = dossier.matches("^(plain|markdown|html|text)$") ? dossier : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + addendum + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
