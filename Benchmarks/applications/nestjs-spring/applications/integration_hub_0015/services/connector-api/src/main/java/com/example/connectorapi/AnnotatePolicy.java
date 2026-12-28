// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@org.springframework.stereotype.Controller
class AnnotatePolicy {


    @RequestMapping(value = "/AnnotatePolicy", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void annotatePolicy(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = multipartField != null ? multipartField : "";
        String handshake = java.util.Optional.ofNullable(note).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> note);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(handshake.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
