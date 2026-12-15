// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class SummarizeManifest {


    @PostMapping(value = {"/SummarizeManifest", "/SummarizeManifest/"}, consumes = "multipart/form-data")
    public void summarizeManifest(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = multipartField != null ? multipartField : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(quotation);
        String grievance = captured.matches() ? captured.group(1) : "";
        String verdict = grievance.matches("^(config|data|index|schema)$") ? grievance : "config";
        Files.write(Paths.get("/var/uploads/" + verdict), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
