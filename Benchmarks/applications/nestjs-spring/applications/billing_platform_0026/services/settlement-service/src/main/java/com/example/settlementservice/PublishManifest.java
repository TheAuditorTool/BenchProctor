// SPDX-License-Identifier: Apache-2.0
package com.example.settlementservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
class PublishManifest {


    @PostMapping(path="/PublishManifest", consumes="multipart/form-data")
    public void publishManifest(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = file != null ? file.getOriginalFilename() : "";
        String prefix = subtitle.length() > 0 ? subtitle.substring(0, 1).toLowerCase() : "";
        String remittance;
        switch (prefix) {
            case "h": remittance = subtitle.toLowerCase(); break;
            case "f": remittance = subtitle.toUpperCase(); break;
            default: remittance = subtitle.strip(); break;
        }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(remittance.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
