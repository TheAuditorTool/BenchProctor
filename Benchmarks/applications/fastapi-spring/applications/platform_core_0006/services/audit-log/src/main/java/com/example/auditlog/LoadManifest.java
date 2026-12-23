// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class LoadManifest {


    @RequestMapping(value = "/LoadManifest", method = RequestMethod.GET)
    @ResponseBody
    public void loadManifest(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        String handshake = transcript.replace("\u0000", "");
        String persona = handshake.matches("^(config|data|index|schema)$") ? handshake : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + persona), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
