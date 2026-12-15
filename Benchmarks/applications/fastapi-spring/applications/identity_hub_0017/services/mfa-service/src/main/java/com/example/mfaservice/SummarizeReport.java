// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class SummarizeReport {


    @RequestMapping(value = "/SummarizeReport", method = RequestMethod.POST)
    @ResponseBody
    public void summarizeReport(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = field != null ? field : "";
        String persona = notice;
        while (persona.endsWith(" ") || persona.endsWith("\t")) { persona = persona.substring(0, persona.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String subject = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(subject), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
