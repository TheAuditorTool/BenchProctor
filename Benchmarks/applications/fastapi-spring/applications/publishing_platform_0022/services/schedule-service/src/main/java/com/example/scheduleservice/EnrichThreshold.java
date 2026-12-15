// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class EnrichThreshold {


    @RequestMapping(path = {"/EnrichThreshold", "/EnrichThreshold/"}, method = RequestMethod.GET)
    public void enrichThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = authorization != null ? authorization : "";
        String addendum = java.util.stream.Stream.of(notice, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path baseName = java.nio.file.Paths.get(addendum).getFileName();
        String byline = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(byline));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
