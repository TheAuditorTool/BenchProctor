// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RotateThreshold {


    @RequestMapping(path = {"/RotateThreshold", "/RotateThreshold/"}, method = RequestMethod.GET)
    public void rotateThreshold(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = java.util.Optional.ofNullable(System.getenv("TELEMETRY_INPUT_0019")).orElse("");
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : heading.split(",")) { tokens.add(token.trim()); }
        String cohort = String.join(",", tokens);
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + cohort}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
