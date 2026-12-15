// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveReport {


    @RequestMapping(path = {"/ArchiveReport", "/ArchiveReport/"}, method = RequestMethod.GET)
    public void archiveReport(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = origin != null ? origin : "";
        String montage = note;
        while (montage.endsWith(" ") || montage.endsWith("\t")) { montage = montage.substring(0, montage.length() - 1); }
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(montage)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
