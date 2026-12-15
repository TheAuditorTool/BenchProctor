// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneCheckpoint {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/PruneCheckpoint", "/PruneCheckpoint/"}, method = RequestMethod.GET)
    public void pruneCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = id != null ? id : "";
        String montage = normalize(note);
        String rendition = montage.matches("^(status|info|list|show)$") ? montage : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + rendition}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
