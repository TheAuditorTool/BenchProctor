// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/PruneDigest", name = "PruneDigest")
class PruneDigest {


    @PostMapping(consumes="multipart/form-data")
    public void pruneDigest(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = file != null ? file.getOriginalFilename() : "";
        String dossier;
        if (excerpt.length() > 65536) { dossier = excerpt.substring(0, 65536); }
        else { dossier = excerpt; }
        if (!dossier.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.write(Paths.get("/var/uploads/" + dossier), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
