// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveDigest {


    @GetMapping("/ArchiveDigest")
    public void archiveDigest(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0045")).orElse("");
        String parcel = String.join(" ", preface.split("[ \\t]+"));
        Runtime.getRuntime().exec(new String[]{"echo", parcel}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
