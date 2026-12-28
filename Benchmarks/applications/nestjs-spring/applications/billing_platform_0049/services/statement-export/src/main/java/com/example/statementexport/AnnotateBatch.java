// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@RestController
class AnnotateBatch {


    @RequestMapping(path = {"/AnnotateBatch", "/AnnotateBatch/"}, method = RequestMethod.GET)
    public void annotateBatch(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = sessionToken != null ? sessionToken : "";
        byte[] hexBytes = new byte[citation.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(citation.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String dunning = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(dunning);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
