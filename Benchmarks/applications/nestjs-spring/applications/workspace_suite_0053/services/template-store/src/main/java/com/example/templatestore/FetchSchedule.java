// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchSchedule {


    @PostMapping("/FetchSchedule")
    public void fetchSchedule(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = field != null ? field : "";
        java.util.function.Supplier<String> valueSupplier = () -> tagline.strip();
        String memo = valueSupplier.get();
        Runtime.getRuntime().exec(new String[]{"echo", memo}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
