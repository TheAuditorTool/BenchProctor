// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CompactReceipt {


    @PostMapping({"/CompactReceipt", "/CompactReceipt/"})
    public void compactReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = field != null ? field : "";
        String verdict = notice.replace("\u0000", "");
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + verdict + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
