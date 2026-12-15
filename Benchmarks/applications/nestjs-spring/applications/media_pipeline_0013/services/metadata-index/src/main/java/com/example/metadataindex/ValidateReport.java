// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ValidateReport", name = "ValidateReport")
class ValidateReport {


    @GetMapping
    public void validateReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = authorization != null ? authorization : "";
        String montage;
        if (synopsis.length() > 65536) { montage = synopsis.substring(0, 65536); }
        else { montage = synopsis; }
        Runtime.getRuntime().exec(new String[]{"echo", montage}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
