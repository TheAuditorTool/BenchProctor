// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ValidateLedger {


    @PostMapping({"/ValidateLedger", "/ValidateLedger/"})
    public void validateLedger(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = field != null ? field : "";
        String voucher;
        if (snippet.length() > 65536) { voucher = snippet.substring(0, 65536); }
        else { voucher = snippet; }
        String backorder = voucher.matches("^(status|info|list|show)$") ? voucher : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
