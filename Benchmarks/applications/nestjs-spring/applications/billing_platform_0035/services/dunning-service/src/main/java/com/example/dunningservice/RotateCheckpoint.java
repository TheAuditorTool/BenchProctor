// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RotateCheckpoint {


    @GetMapping("/RotateCheckpoint")
    public void rotateCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = id != null ? id : "";
        String arrears;
        if (subject.length() > 65536) { arrears = subject.substring(0, 65536); }
        else { arrears = subject; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(arrears).getFileName();
        String dunning = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(dunning));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
