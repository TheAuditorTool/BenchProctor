// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class BuildReport {


    @RequestMapping(value = "/BuildReport", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void buildReport(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = file != null ? file.getOriginalFilename() : "";
        String consignment = phrase.replace("\u0000", "");
        String socketRaw = String.valueOf(consignment);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
