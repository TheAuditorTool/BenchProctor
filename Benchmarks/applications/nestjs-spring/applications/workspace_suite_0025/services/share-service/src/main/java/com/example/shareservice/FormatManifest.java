// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class FormatManifest {


    @PostMapping(path="/FormatManifest", consumes="multipart/form-data")
    public void formatManifest(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = file != null ? file.getOriginalFilename() : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(excerpt);
        String summary = captured.matches() ? captured.group(1) : "";
        if (!summary.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        String content = Files.readString(Paths.get("/var/app/data/" + summary), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
