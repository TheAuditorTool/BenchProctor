// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class MergeThreshold {


    @RequestMapping(value = "/MergeThreshold", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void mergeThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = multipartField != null ? multipartField : "";
        java.util.Map.Entry<String, Boolean> kv = notice.startsWith("\uFEFF") ? java.util.Map.entry(notice.substring(1), true) : java.util.Map.entry(notice, false);
        String remittance = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + remittance), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
