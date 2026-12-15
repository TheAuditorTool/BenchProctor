// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ValidateBatch", name = "ValidateBatch")
class ValidateBatch {


    @GetMapping
    public void validateBatch(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        byte[] hexBytes = new byte[transcript.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(transcript.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String bulletin = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path baseName = java.nio.file.Paths.get(bulletin).getFileName();
        String caption = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(caption);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
