// SPDX-License-Identifier: Apache-2.0
package com.example.jobservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@RestController
class NormalizeIndex {


    @RequestMapping(path = {"/NormalizeIndex", "/NormalizeIndex/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void normalizeIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = xmlBody;
        String persona = passage;
        while (persona.endsWith(" ") || persona.endsWith("\t")) { persona = persona.substring(0, persona.length() - 1); }
        org.yaml.snakeyaml.LoaderOptions loaderOptions = new org.yaml.snakeyaml.LoaderOptions();
        loaderOptions.setTagInspector(tag -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(loaderOptions));
        Object obj = yaml.load(persona);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
