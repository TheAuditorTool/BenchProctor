// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
@RequestMapping(path = "/ArchiveBundle", name = "ArchiveBundle")
class ArchiveBundle {


    @GetMapping
    public void archiveBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = authorization != null ? authorization : "";
        String footnote;
        if (phrase.length() > 65536) { footnote = phrase.substring(0, 65536); }
        else { footnote = phrase; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(footnote.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
