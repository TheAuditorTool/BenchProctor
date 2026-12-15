// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class RotateStream {


    @RequestMapping(value = "/RotateStream", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rotateStream(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = file != null ? file.getOriginalFilename() : "";
        String montage = java.util.stream.Stream.of(footnote, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.net.URL probeUrl = java.net.URI.create(montage).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
