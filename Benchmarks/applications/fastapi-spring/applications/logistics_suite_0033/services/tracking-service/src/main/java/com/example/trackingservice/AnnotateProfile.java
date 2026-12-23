// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateProfile {


    @RequestMapping(path = {"/AnnotateProfile", "/AnnotateProfile/"}, method = RequestMethod.GET)
    public void annotateProfile(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0033")).orElse("");
        String consignment = java.util.Optional.ofNullable(excerpt).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> excerpt);
        if (!consignment.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.write(Paths.get("/var/uploads/" + consignment), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
