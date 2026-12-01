// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class CompactRecord {


    @GET
    @Path("/CompactRecord/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactRecord(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = pathId;
        String montage = citation.isEmpty() ? "default" : citation;
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String rendition = policy.sanitize(montage);
        return Response.ok("<div>" + rendition + "</div>", MediaType.TEXT_HTML).build();
    }
}
