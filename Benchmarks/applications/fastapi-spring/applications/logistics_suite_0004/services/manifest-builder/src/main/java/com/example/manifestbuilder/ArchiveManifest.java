// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class ArchiveManifest {


    @RequestMapping(value = "/ArchiveManifest", method = RequestMethod.GET)
    @ResponseBody
    public void archiveManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = authorization != null ? authorization : "";
        String consignment = java.util.stream.Stream.of(excerpt, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String parcel = consignment.matches("^(config|data|index|schema)$") ? consignment : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + parcel), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
