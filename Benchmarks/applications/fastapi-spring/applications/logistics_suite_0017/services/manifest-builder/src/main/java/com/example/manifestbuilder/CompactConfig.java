// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CompactConfig {


    @GetMapping("/CompactConfig")
    public void compactConfig(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = userAgent != null ? userAgent : "";
        String prefix = heading.length() > 0 ? heading.substring(0, 1).toLowerCase() : "";
        String parcel;
        switch (prefix) {
            case "h": parcel = heading.toLowerCase(); break;
            case "f": parcel = heading.toUpperCase(); break;
            default: parcel = heading.strip(); break;
        }
        Files.write(Paths.get("/var/uploads/" + parcel), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
