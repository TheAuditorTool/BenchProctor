// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class FetchProfile {


    @RequestMapping(value = "/FetchProfile", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void fetchProfile(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = file != null ? file.getOriginalFilename() : "";
        String arrears = java.util.Optional.ofNullable(paragraph).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> paragraph);
        Files.delete(Paths.get("/var/app/data/" + arrears));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
