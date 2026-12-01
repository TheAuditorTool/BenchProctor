// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FetchConfig {


    @GetMapping("/FetchConfig")
    public void fetchConfig(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0049")).orElse("");
        java.util.function.Supplier<String> valueSupplier = () -> synopsis.strip();
        String transcript = valueSupplier.get();
        new ProcessBuilder("echo", transcript).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
