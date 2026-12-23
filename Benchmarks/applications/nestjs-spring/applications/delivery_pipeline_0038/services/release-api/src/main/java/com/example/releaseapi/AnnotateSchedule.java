// SPDX-License-Identifier: Apache-2.0
package com.example.releaseapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@org.springframework.stereotype.Controller
class AnnotateSchedule {


    @RequestMapping(value = "/AnnotateSchedule", method = RequestMethod.GET)
    @ResponseBody
    public void annotateSchedule(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0038")).orElse("");
        String transcript = java.util.Optional.ofNullable(heading).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> heading);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(transcript);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
