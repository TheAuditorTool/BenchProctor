// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
import javax.validation.Valid;

@RestController
class ValidateSnapshot {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/ValidateSnapshot")
    public void validateSnapshot(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = req.payload;
        String transcript;
        if (synopsis.length() > 256) { transcript = synopsis.substring(0, 256); }
        else { transcript = synopsis; }
        byte[] serBytes = java.util.Base64.getDecoder().decode(transcript);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
