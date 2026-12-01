// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectSupplier {


    @PostMapping("/CollectSupplier")
    public void collectSupplier(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = field != null ? field : "";
        String backorder = java.net.URLDecoder.decode(preface, java.nio.charset.StandardCharsets.UTF_8);
        String restock = org.owasp.encoder.Encode.forHtml(backorder);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + restock + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
