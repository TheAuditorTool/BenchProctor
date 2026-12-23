// SPDX-License-Identifier: Apache-2.0
package com.example.cyclecount;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ArchiveReport", name = "ArchiveReport")
class ArchiveReport {


    @GetMapping
    public void archiveReport(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(System.getenv("INVENTORY_INPUT_0064")).orElse("");
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + caption}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
