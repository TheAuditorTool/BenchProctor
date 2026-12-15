// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichDigest {


    @RequestMapping(value = "/EnrichDigest", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void enrichDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = rawBody != null ? rawBody : "";
        String headline;
        try { headline = new String(java.util.Base64.getDecoder().decode(remark), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { headline = remark; }
        String caption = headline.matches("^(plain|markdown|html|text)$") ? headline : "plain";
        response.getWriter().print("<div>" + caption + "</div>");
    }
}
