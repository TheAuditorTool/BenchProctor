// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeManifest {


    @GetMapping("/MergeManifest")
    public void mergeManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = authorization != null ? authorization : "";
        Runtime.getRuntime().exec(new String[]{"echo", summary}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
