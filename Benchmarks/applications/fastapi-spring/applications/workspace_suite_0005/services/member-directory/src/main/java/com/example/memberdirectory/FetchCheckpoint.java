// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@RestController
class FetchCheckpoint {


    @PostMapping(path="/FetchCheckpoint", consumes="multipart/form-data")
    public void fetchCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = multipartField != null ? multipartField : "";
        String snippet;
        try { snippet = String.valueOf(Integer.parseInt(citation)); }
        catch (NumberFormatException e) { snippet = citation; }
        org.yaml.snakeyaml.LoaderOptions loaderOptions = new org.yaml.snakeyaml.LoaderOptions();
        loaderOptions.setTagInspector(tag -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(loaderOptions));
        Object obj = yaml.load(snippet);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
