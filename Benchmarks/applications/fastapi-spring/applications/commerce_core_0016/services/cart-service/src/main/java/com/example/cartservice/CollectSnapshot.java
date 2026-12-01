// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class CollectSnapshot {


    @PostMapping(path="/CollectSnapshot", consumes="multipart/form-data")
    public void collectSnapshot(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = file != null ? file.getOriginalFilename() : "";
        String voucher = heading.isEmpty() ? "default" : heading;
        Files.delete(Paths.get("/var/app/data/" + voucher));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
