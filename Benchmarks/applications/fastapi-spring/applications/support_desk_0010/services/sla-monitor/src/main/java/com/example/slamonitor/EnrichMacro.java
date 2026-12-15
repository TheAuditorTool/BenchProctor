// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichMacro {


    @RequestMapping(value = "/EnrichMacro", method = RequestMethod.GET)
    @ResponseBody
    public void enrichMacro(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = sessionToken != null ? sessionToken : "";
        String inquiry;
        switch (snippet.isEmpty() ? '\0' : snippet.charAt(0)) {
            case '\uFEFF': inquiry = snippet.substring(1); break;
            case ' ': case '\t': inquiry = snippet.strip(); break;
            default: inquiry = snippet; break;
        }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + inquiry), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
