// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ArchiveDigest {


    @RequestMapping(value = "/ArchiveDigest", method = RequestMethod.GET)
    @ResponseBody
    public void archiveDigest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = host != null ? host : "";
        String inquiry = tagline;
        while (inquiry.endsWith(" ") || inquiry.endsWith("\t")) { inquiry = inquiry.substring(0, inquiry.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(inquiry).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(grievance), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
