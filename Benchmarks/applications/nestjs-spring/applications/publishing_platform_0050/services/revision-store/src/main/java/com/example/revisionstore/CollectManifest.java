// SPDX-License-Identifier: Apache-2.0
package com.example.revisionstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CollectManifest {


    @RequestMapping(path = {"/CollectManifest", "/CollectManifest/"}, method = RequestMethod.GET)
    public void collectManifest(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0050")).orElse("");
        String byline = synopsis.replace("\u0000", "");
        if (!byline.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + byline);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
