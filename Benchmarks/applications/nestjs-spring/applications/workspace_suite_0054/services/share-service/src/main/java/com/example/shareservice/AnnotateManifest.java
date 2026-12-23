// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AnnotateManifest {


    @RequestMapping(value = "/AnnotateManifest", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void annotateManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = rawBody != null ? rawBody : "";
        byte[] raw = blurb.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String wording = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        if (!wording.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(wording);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
