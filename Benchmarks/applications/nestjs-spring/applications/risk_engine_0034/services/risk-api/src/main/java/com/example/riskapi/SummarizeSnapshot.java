// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class SummarizeSnapshot {


    @RequestMapping(path = {"/SummarizeSnapshot", "/SummarizeSnapshot/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void summarizeSnapshot(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = file != null ? file.getOriginalFilename() : "";
        String verdict = java.util.Optional.ofNullable(paragraph).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> paragraph);
        if (!verdict.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + verdict);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
