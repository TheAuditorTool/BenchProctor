// SPDX-License-Identifier: Apache-2.0
package com.example.customsservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@RestController
class BuildIndex {


    @RequestMapping(path = {"/BuildIndex", "/BuildIndex/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void buildIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = rawBody != null ? rawBody : "";
        java.util.Map.Entry<String, Boolean> entry = tagline.startsWith("\uFEFF") ? java.util.Map.entry(tagline.substring(1), true) : java.util.Map.entry(tagline, false);
        String parcel = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(parcel);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
