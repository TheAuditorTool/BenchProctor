// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@RestController
@RequestMapping(path = "/ExportIndex", name = "ExportIndex")
class ExportIndex {


    @GetMapping
    public void exportIndex(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("MESSAGING_INPUT_0040")).orElse("");
        java.util.Map<String, String> fields = java.util.Map.of("value", preface);
        String bulletin = fields.getOrDefault("value", "");
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(bulletin);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
