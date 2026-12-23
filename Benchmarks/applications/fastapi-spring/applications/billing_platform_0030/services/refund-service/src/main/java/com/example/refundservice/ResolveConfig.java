// SPDX-License-Identifier: Apache-2.0
package com.example.refundservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveConfig", name = "ResolveConfig")
class ResolveConfig {


    @GetMapping
    public void resolveConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = referer != null ? referer : "";
        String arrears;
        if (snippet.length() > 65536) { arrears = snippet.substring(0, 65536); }
        else { arrears = snippet; }
        Runtime.getRuntime().exec(new String[]{"echo", arrears}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
