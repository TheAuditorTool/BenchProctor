// SPDX-License-Identifier: Apache-2.0
package com.example.customsservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class RotateConfig {


    @RequestMapping(value = "/RotateConfig", method = RequestMethod.GET)
    @ResponseBody
    public void rotateConfig(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0062")).orElse("");
        String parcel = tagline;
        while (parcel.endsWith(" ") || parcel.endsWith("\t")) { parcel = parcel.substring(0, parcel.length() - 1); }
        Files.delete(Paths.get("/var/app/data/" + parcel));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
