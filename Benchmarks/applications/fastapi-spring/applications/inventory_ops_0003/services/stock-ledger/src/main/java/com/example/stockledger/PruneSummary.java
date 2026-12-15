// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/PruneSummary", name = "PruneSummary")
class PruneSummary {


    @GetMapping
    public void pruneSummary(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = java.util.Optional.ofNullable(System.getenv("INVENTORY_INPUT_0003")).orElse("");
        String restock = java.util.Optional.ofNullable(notice).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> notice);
        Runtime.getRuntime().exec(new String[]{"echo", restock}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
