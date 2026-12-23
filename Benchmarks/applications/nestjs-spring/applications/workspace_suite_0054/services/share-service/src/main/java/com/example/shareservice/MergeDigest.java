// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class MergeDigest {


    @RequestMapping(value = "/MergeDigest", method = RequestMethod.GET)
    @ResponseBody
    public void mergeDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = authorization != null ? authorization : "";
        String wording;
        try { wording = String.valueOf(Integer.parseInt(blurb)); }
        catch (NumberFormatException e) { wording = blurb; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(wording).getFileName();
        String note = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Files.copy(java.nio.file.Paths.get(note), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
