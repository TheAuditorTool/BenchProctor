// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class BuildReceipt {

    static final class FormData {
        private final String payload;
        FormData(String payload) { this.payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
        String getPayload() { return payload; }
    }

    @GetMapping({"/BuildReceipt", "/BuildReceipt/"})
    public void buildReceipt(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0051")).orElse("");
        FormData payload = new FormData(note);
        String byline = payload.getPayload();
        try (java.io.ObjectInputStream draftIn = new java.io.ObjectInputStream(new java.io.ByteArrayInputStream(java.util.Base64.getDecoder().decode(byline)))) {
            draftIn.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter("java.lang.String;java.util.HashMap;!*"));
            Object restoredDraft = draftIn.readObject();
            response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
