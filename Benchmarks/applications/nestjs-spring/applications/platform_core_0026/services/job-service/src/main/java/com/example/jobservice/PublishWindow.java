// SPDX-License-Identifier: Apache-2.0
package com.example.jobservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PublishWindow {


    @RequestMapping(value = "/PublishWindow", method = RequestMethod.GET)
    @ResponseBody
    public void publishWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = authorization != null ? authorization : "";
        java.nio.file.Path baseName = java.nio.file.Paths.get(note).getFileName();
        String handshake = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        try (java.io.InputStream dataIn = new java.io.FileInputStream(handshake)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
