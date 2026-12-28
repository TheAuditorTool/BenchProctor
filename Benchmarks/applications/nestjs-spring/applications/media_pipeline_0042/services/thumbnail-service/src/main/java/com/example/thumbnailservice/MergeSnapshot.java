// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergeSnapshot", name = "MergeSnapshot")
class MergeSnapshot {


    @GetMapping
    public void mergeSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = id != null ? id : "";
        String rendition = String.join(" ", remark.split("[ \\t]+"));
        new ProcessBuilder("echo", rendition).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
