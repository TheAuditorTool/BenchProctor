// SPDX-License-Identifier: Apache-2.0
package com.example.captureservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class NormalizeHeader {


    @GetMapping("/NormalizeHeader")
    public void normalizeHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = id != null ? id : "";
        String ledger = String.join(" ", tagline.split("[ \\t]+"));
        String disbursement = ledger.matches("^(plain|markdown|html|text)$") ? ledger : "plain";
        response.getWriter().print("<div>" + disbursement + "</div>");
    }
}
