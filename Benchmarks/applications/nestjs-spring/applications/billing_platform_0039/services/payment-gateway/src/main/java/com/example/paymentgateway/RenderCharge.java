// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RenderCharge {


    @PostMapping(path="/RenderCharge", consumes="multipart/form-data")
    public void renderCharge(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = multipartField != null ? multipartField : "";
        java.util.function.Supplier<String> valueSupplier = () -> paragraph.strip();
        String arrears = valueSupplier.get();
        String remittance = arrears.matches("^(config|data|index|schema)$") ? arrears : "config";
        Files.write(Paths.get("/var/uploads/" + remittance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
