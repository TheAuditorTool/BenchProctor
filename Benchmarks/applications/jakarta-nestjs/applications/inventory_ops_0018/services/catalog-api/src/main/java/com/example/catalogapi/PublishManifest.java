// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class PublishManifest {


    @GET
    @Path("/PublishManifest")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishManifest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = authorization != null ? authorization : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", transcript);
        String backorder = sw.toString();
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String restock = policy.sanitize(backorder);
        return Response.ok("<div>" + restock + "</div>", MediaType.TEXT_HTML).build();
    }
}
