// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneThreshold {


    @RequestMapping(path = {"/PruneThreshold", "/PruneThreshold/"}, method = RequestMethod.GET)
    public void pruneThreshold(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0039")).orElse("");
        String heading = headline.isEmpty() ? "default" : headline;
        Files.delete(Paths.get("/var/app/data/" + heading));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
