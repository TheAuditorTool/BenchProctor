// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectThreshold {


    @RequestMapping(path = {"/CollectThreshold", "/CollectThreshold/"}, method = RequestMethod.GET)
    public void collectThreshold(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = id != null ? id : "";
        String dunning = java.util.stream.Stream.of(citation, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String content = Files.readString(Paths.get("/var/app/data/" + dunning), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
