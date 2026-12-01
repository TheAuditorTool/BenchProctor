// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneRoster {


    @GetMapping("/PruneRoster")
    public void pruneRoster(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = java.util.Optional.ofNullable(System.getenv("ORDERS_INPUT_0031")).orElse("");
        java.util.Properties container = new java.util.Properties();
        container.setProperty("value", remark);
        String voucher = container.getProperty("value", "");
        Files.delete(Paths.get("/var/app/data/" + voucher));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
