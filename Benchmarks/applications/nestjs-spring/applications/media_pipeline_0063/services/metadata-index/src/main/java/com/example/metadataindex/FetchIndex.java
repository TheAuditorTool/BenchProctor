// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/FetchIndex", name = "FetchIndex")
class FetchIndex {


    @GetMapping
    public void fetchIndex(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = id != null ? id : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : snippet.split(",")) { tokens.add(token.trim()); }
        String montage = String.join(",", tokens);
        String rendition = montage.matches("^(plain|markdown|html|text)$") ? montage : "plain";
        response.getWriter().print("<div>" + rendition + "</div>");
    }
}
