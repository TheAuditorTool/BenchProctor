// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneRedaction {


    @RequestMapping(path = {"/PruneRedaction", "/PruneRedaction/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void pruneRedaction(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = multipartField != null ? multipartField : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(memo);
        String addendum = dataBuilder.toString();
        if (!addendum.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.write(Paths.get("/var/uploads/" + addendum), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
