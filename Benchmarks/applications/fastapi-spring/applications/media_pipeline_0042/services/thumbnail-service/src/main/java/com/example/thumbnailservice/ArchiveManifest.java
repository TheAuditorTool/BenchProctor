// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ArchiveManifest {


    @RequestMapping(value = "/ArchiveManifest", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void archiveManifest(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = xmlBody;
        java.util.Map.Entry<String, Boolean> entry = remark.startsWith("\uFEFF") ? java.util.Map.entry(remark.substring(1), true) : java.util.Map.entry(remark, false);
        String rendition = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        if (!rendition.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + rendition);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
