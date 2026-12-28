// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ReconcileReservation {


    @RequestMapping(path = {"/ReconcileReservation", "/ReconcileReservation/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void reconcileReservation(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = file != null ? file.getOriginalFilename() : "";
        String restock;
        if (remark.length() > 65536) { restock = remark.substring(0, 65536); }
        else { restock = remark; }
        if (!restock.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + restock)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
