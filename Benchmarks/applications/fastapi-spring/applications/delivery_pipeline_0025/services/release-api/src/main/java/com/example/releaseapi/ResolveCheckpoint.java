// SPDX-License-Identifier: Apache-2.0
package com.example.releaseapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ResolveCheckpoint {


    @GetMapping("/ResolveCheckpoint")
    public void resolveCheckpoint(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0025")).orElse("");
        java.util.Properties holder = new java.util.Properties();
        holder.setProperty("value", note);
        String footnote = holder.getProperty("value", "");
        java.nio.file.Path baseName = java.nio.file.Paths.get(footnote).getFileName();
        String preface = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(preface), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
