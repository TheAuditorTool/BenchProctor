// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PublishHeader {


    @RequestMapping(value = "/PublishHeader", method = RequestMethod.GET)
    @ResponseBody
    public void publishHeader(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = origin != null ? origin : "";
        String voucher = java.util.stream.Stream.of(snippet, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + voucher);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
