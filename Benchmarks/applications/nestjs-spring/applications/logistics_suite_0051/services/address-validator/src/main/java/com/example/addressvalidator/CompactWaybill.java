// SPDX-License-Identifier: Apache-2.0
package com.example.addressvalidator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CompactWaybill {


    @RequestMapping(value = "/CompactWaybill", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void compactWaybill(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        String consignment = java.util.stream.Stream.of(caption, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(consignment).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String parcel = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(parcel);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
