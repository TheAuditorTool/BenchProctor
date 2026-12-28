// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class MergeThreshold {


    @GetMapping({"/MergeThreshold", "/MergeThreshold/"})
    public void mergeThreshold(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = userAgent != null ? userAgent : "";
        String restock = java.util.Arrays.stream(remark.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String backorder = restock.matches("^(config|data|index|schema)$") ? restock : "config";
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + backorder);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
