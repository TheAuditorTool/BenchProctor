// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ExportReport {


    @PostMapping("/ExportReport")
    public void exportReport(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = field != null ? field : "";
        String grievance = citation.replace("\u0000", "");
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + grievance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
