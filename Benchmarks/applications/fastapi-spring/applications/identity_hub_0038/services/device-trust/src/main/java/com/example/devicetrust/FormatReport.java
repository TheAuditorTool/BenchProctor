// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class FormatReport {


    @RequestMapping(value = "/FormatReport", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void formatReport(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = file != null ? file.getOriginalFilename() : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(tagline);
        String persona = dataBuilder.toString();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(persona)) { response.sendError(403); return; }
        String passage = "/var/app/data/" + persona;
        java.nio.file.Files.copy(java.nio.file.Paths.get(passage), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
