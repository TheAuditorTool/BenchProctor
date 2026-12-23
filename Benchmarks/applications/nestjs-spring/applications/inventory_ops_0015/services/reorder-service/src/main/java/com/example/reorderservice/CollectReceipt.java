// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class CollectReceipt {


    @RequestMapping(value = "/CollectReceipt", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void collectReceipt(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(snippet);
        String backorder = dataBuilder.toString();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(backorder)) { response.sendError(403); return; }
        String restock = "/var/app/data/" + backorder;
        Files.write(Paths.get(restock), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
