// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class BuildDigest {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(path = {"/BuildDigest", "/BuildDigest/"}, method = RequestMethod.POST)
    public void buildDigest(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = req.payload;
        String disbursement = java.util.Arrays.stream(headline.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + disbursement);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
