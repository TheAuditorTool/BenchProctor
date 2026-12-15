// SPDX-License-Identifier: Apache-2.0
package com.example.reconcileservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergePayout", name = "MergePayout")
class MergePayout {


    @GetMapping
    public void mergePayout(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0009")).orElse("");
        String ledger = java.util.stream.Stream.of(headline, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + ledger);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
