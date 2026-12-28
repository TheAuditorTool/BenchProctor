// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class NormalizeDevice {


    @RequestMapping(value = "/NormalizeDevice", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void normalizeDevice(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        java.nio.file.Path baseName = java.nio.file.Paths.get(subtitle).getFileName();
        String footnote = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(footnote));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
