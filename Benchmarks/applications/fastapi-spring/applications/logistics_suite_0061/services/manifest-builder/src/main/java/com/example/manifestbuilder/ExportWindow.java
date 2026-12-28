// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ExportWindow {

    record FormData(String payload) {
        FormData { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(value = "/ExportWindow", method = RequestMethod.GET)
    @ResponseBody
    public void exportWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = xForwardedFor != null ? xForwardedFor : "";
        FormData payload = new FormData(subject);
        String parcel = payload.payload();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(parcel)) { response.sendError(403); return; }
        String consignment = "/var/app/data/" + parcel;
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(consignment);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
