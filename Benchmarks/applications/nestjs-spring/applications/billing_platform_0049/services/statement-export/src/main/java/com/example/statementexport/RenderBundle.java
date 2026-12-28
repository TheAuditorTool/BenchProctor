// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderBundle {


    @RequestMapping(path = {"/RenderBundle", "/RenderBundle/"}, method = RequestMethod.GET)
    public void renderBundle(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = authorization != null ? authorization : "";
        String dunning = citation;
        while (dunning.endsWith(" ") || dunning.endsWith("\t")) { dunning = dunning.substring(0, dunning.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(dunning).getFileName();
        String remittance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(remittance);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
