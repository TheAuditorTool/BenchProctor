// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ArchiveManifest", name = "ArchiveManifest")
class ArchiveManifest {


    @GetMapping("/{*pathId}")
    public void archiveManifest(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = pathId.replaceFirst("^/", "");
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String consignment = transform.apply(excerpt);
        String parcel = consignment.matches("^(plain|markdown|html|text)$") ? consignment : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(parcel);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
