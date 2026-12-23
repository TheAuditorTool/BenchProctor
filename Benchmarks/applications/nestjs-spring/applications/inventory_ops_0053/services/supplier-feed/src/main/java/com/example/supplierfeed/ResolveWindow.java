// SPDX-License-Identifier: Apache-2.0
package com.example.supplierfeed;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class ResolveWindow {


    @RequestMapping(value = "/ResolveWindow", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void resolveWindow(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        String backorder = java.util.stream.Stream.of(preface, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + backorder), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
