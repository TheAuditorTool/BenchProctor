// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class NormalizeProfile {


    @RequestMapping(path = {"/NormalizeProfile", "/NormalizeProfile/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void normalizeProfile(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        String disbursement = java.util.stream.Stream.of(notice, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String content = Files.readString(Paths.get("/var/app/data/" + disbursement), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
