// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class RenderReport {


    @RequestMapping(path = {"/RenderReport", "/RenderReport/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void renderReport(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = file != null ? file.getOriginalFilename() : "";
        String bulletin;
        if (summary.length() > 65536) { bulletin = summary.substring(0, 65536); }
        else { bulletin = summary; }
        if (!bulletin.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + bulletin)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
