// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class PruneProfile {


    @RequestMapping(value = "/PruneProfile", method = RequestMethod.GET)
    @ResponseBody
    public void pruneProfile(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = referer != null ? referer : "";
        Files.delete(Paths.get("/var/app/data/" + note));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
