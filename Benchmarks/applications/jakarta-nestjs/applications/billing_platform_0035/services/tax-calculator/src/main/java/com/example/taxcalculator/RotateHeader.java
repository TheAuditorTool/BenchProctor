// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/RotateHeader")
public class RotateHeader {


    @POST
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateHeader(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = field != null ? field : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        java.util.Map.Entry<String, Boolean> pair = subject.startsWith("\uFEFF") ? java.util.Map.entry(subject.substring(1), true) : java.util.Map.entry(subject, false);
        String arrears = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        com.vladsch.flexmark.parser.Parser mdParser = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer mdRenderer = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String mdRendered = mdRenderer.render(mdParser.parse(arrears));
        org.owasp.html.PolicyFactory mdPolicy = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String dunning = mdPolicy.sanitize(mdRendered);
        return Response.ok("<div>" + dunning + "</div>", MediaType.TEXT_HTML).build();
    }
}
