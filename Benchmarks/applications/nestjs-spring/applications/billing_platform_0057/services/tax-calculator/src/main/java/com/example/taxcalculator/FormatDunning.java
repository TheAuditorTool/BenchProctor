// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FormatDunning {


    @GetMapping({"/FormatDunning", "/FormatDunning/"})
    public void formatDunning(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = id != null ? id : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", caption);
        String remittance = sw.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + remittance);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
