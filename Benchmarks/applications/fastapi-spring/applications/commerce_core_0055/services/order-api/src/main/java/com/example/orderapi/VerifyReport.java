// SPDX-License-Identifier: Apache-2.0
package com.example.orderapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class VerifyReport {


    @RequestMapping(value = "/VerifyReport", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void verifyReport(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = xmlBody;
        String backorder = transcript;
        while (backorder.endsWith(" ") || backorder.endsWith("\t")) { backorder = backorder.substring(0, backorder.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(backorder).getFileName();
        String voucher = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(voucher), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
