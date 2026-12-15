// SPDX-License-Identifier: Apache-2.0
package com.example.recoveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class MergeBundle {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/MergeBundle", "/MergeBundle/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void mergeBundle(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = xmlBody;
        String persona = normalize(citation);
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(persona));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
