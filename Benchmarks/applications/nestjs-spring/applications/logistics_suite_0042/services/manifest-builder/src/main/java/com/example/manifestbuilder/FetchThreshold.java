// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
class FetchThreshold {


    @RequestMapping(path = {"/FetchThreshold", "/FetchThreshold/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void fetchThreshold(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = file != null ? file.getOriginalFilename() : "";
        String consignment;
        try { consignment = String.valueOf(Integer.parseInt(blurb)); }
        catch (NumberFormatException e) { consignment = blurb; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(consignment.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
