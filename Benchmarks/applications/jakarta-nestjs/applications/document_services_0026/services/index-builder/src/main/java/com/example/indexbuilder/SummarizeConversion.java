// SPDX-License-Identifier: Apache-2.0
package com.example.indexbuilder;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class SummarizeConversion {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeConversion(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String addendum = preface.isEmpty() ? "default" : preface;
        String dossier = org.owasp.encoder.Encode.forHtml(addendum);
        return Response.ok("<div>" + dossier + "</div>", MediaType.TEXT_HTML).build();
    }
}
