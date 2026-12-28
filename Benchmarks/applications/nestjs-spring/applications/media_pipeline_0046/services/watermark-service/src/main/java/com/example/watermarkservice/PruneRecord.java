// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class PruneRecord {


    @RequestMapping(value = "/PruneRecord", method = RequestMethod.GET)
    @ResponseBody
    public void pruneRecord(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = sessionToken != null ? sessionToken : "";
        String montage = java.util.Optional.ofNullable(remark).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> remark);
        Files.write(Paths.get("/var/uploads/" + montage), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
