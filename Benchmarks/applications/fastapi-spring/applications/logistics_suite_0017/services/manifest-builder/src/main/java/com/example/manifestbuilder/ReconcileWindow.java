// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ReconcileWindow {


    @GetMapping("/ReconcileWindow")
    public void reconcileWindow(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = xCustomHeader != null ? xCustomHeader : "";
        java.util.function.Supplier<String> valueSupplier = () -> heading.strip();
        String parcel = valueSupplier.get();
        String consignment = org.owasp.encoder.Encode.forHtml(parcel);
        response.getWriter().print("<div>" + consignment + "</div>");
    }
}
