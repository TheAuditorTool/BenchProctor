// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@org.springframework.stereotype.Controller
class CollectWindow {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(value = "/CollectWindow", method = RequestMethod.POST)
    @ResponseBody
    public void collectWindow(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = req.payload;
        String handshake;
        switch (note.isEmpty() ? '\0' : note.charAt(0)) {
            case '\uFEFF': handshake = note.substring(1); break;
            case ' ': case '\t': handshake = note.strip(); break;
            default: handshake = note; break;
        }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + handshake), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
