// SPDX-License-Identifier: Apache-2.0
package com.example.cyclecount;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class EnrichAllocation {


    @PostMapping(path="/EnrichAllocation", consumes="application/xml")
    public void enrichAllocation(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        String restock;
        try { restock = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { restock = caption; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(restock).getFileName();
        String backorder = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(backorder);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
