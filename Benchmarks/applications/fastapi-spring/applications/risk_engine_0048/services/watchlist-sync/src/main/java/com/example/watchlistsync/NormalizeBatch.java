// SPDX-License-Identifier: Apache-2.0
package com.example.watchlistsync;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class NormalizeBatch {


    @RequestMapping(path = {"/NormalizeBatch", "/NormalizeBatch/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void normalizeBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = multipartField != null ? multipartField : "";
        String verdict;
        if (memo.length() > 65536) { verdict = memo.substring(0, 65536); }
        else { verdict = memo; }
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(verdict);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
