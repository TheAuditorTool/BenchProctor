// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ExportCarrier", name = "ExportCarrier")
class ExportCarrier {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping
    public void exportCarrier(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0060")).orElse("");
        String parcel = normalize(wording);
        new ProcessBuilder("echo", parcel).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
