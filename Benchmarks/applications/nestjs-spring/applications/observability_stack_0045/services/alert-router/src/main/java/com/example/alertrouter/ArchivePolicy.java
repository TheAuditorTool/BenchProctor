// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchivePolicy {


    @RequestMapping(path = {"/ArchivePolicy", "/ArchivePolicy/"}, method = RequestMethod.GET)
    public void archivePolicy(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = xForwardedFor != null ? xForwardedFor : "";
        String cohort;
        switch (heading.isEmpty() ? '\0' : heading.charAt(0)) {
            case '\uFEFF': cohort = heading.substring(1); break;
            case ' ': case '\t': cohort = heading.strip(); break;
            default: cohort = heading; break;
        }
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(cohort));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
