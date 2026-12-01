// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ValidateManifest {


    @GetMapping("/ValidateManifest")
    public void validateManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = authorization != null ? authorization : "";
        java.util.function.Supplier<String> valueSupplier = () -> subtitle.strip();
        String handshake = valueSupplier.get();
        response.getWriter().print("<div>" + handshake + "</div>");
    }
}
