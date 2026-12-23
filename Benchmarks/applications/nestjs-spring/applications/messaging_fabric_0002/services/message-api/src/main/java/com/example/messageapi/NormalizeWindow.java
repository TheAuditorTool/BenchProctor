// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class NormalizeWindow {


    @RequestMapping(value = "/NormalizeWindow", method = RequestMethod.GET)
    @ResponseBody
    public void normalizeWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = authorization != null ? authorization : "";
        String bulletin = java.util.Arrays.stream(phrase.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        Files.write(Paths.get("/var/uploads/" + bulletin), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
