// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ExportCase {


    @RequestMapping(value = "/ExportCase", method = RequestMethod.GET)
    @ResponseBody
    public void exportCase(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = origin != null ? origin : "";
        String grievance;
        switch (tagline.isEmpty() ? '\0' : tagline.charAt(0)) {
            case '\uFEFF': grievance = tagline.substring(1); break;
            case ' ': case '\t': grievance = tagline.strip(); break;
            default: grievance = tagline; break;
        }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(grievance)) { response.sendError(403); return; }
        String verdict = "/var/app/data/" + grievance;
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(verdict);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
