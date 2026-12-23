// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class PublishEscalation {


    @RequestMapping(value = "/PublishEscalation", method = RequestMethod.GET)
    @ResponseBody
    public void publishEscalation(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0049")).orElse("");
        String inquiry;
        switch (passage.isEmpty() ? '\0' : passage.charAt(0)) {
            case '\uFEFF': inquiry = passage.substring(1); break;
            case ' ': case '\t': inquiry = passage.strip(); break;
            default: inquiry = passage; break;
        }
        Files.write(Paths.get("/var/uploads/" + inquiry), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
