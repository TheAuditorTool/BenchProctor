// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class BuildWindow {


    @RequestMapping(value = "/BuildWindow", method = RequestMethod.GET)
    @ResponseBody
    public void buildWindow(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0049")).orElse("");
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", passage));
        String inquiry = options.get("value");
        java.nio.file.Path baseName = java.nio.file.Paths.get(inquiry).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(grievance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
