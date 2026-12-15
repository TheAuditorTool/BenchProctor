// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ValidateThreshold {


    @RequestMapping(value = "/ValidateThreshold", method = RequestMethod.GET)
    @ResponseBody
    public void validateThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = referer != null ? referer : "";
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties property = new java.util.Properties(fieldDefaults);
        if (!tagline.isBlank()) { property.setProperty("value", tagline); }
        String gauge = property.getProperty("value");
        String cohort = gauge.matches("^(config|data|index|schema)$") ? gauge : "config";
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + cohort);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
