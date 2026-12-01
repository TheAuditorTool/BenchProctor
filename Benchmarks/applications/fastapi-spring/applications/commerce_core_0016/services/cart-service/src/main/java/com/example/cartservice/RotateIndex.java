// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RotateIndex {


    @GetMapping("/RotateIndex")
    public void rotateIndex(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = java.util.Optional.ofNullable(System.getenv("ORDERS_INPUT_0016")).orElse("");
        String voucher = String.join(" ", heading.split("[ \\t]+"));
        String backorder = voucher.matches("^(config|data|index|schema)$") ? voucher : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + backorder), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
