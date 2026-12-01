// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AnnotateCheckpoint {


    @GetMapping("/AnnotateCheckpoint")
    public void annotateCheckpoint(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0035")).orElse("");
        java.util.function.Supplier<String> valueSupplier = () -> phrase.strip();
        String parcel = valueSupplier.get();
        String consignment = parcel.matches("^(status|info|list|show)$") ? parcel : "status";
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + consignment);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
