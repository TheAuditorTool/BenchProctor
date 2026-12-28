// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactSchedule", name = "CompactSchedule")
class CompactSchedule {


    @GetMapping
    public void compactSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = referer != null ? referer : "";
        String grievance = String.format("%.65536s", remark);
        Runtime.getRuntime().exec(new String[]{"echo", grievance}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
