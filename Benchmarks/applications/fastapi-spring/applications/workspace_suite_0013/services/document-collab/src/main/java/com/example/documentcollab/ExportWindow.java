// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ExportWindow {


    @GetMapping({"/ExportWindow", "/ExportWindow/"})
    public void exportWindow(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = referer != null ? referer : "";
        String memo = String.join(" ", notice.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + memo + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
