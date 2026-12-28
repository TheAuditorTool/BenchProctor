// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateMessage {


    @GetMapping({"/AnnotateMessage", "/AnnotateMessage/"})
    public void annotateMessage(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("MESSAGING_INPUT_0011")).orElse("");
        java.util.Map.Entry<String, Boolean> tuple = headline.startsWith("\uFEFF") ? java.util.Map.entry(headline.substring(1), true) : java.util.Map.entry(headline, false);
        String bulletin = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        if (!bulletin.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.write(Paths.get("/var/uploads/" + bulletin), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
