// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class LoadBatch {


    @GET
    @Path("/LoadBatch")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadBatch(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = authorization != null ? authorization : "";
        String persona;
        if (subtitle.length() > 256) { persona = subtitle.substring(0, 256); }
        else { persona = subtitle; }
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String handshake = policy.sanitize(persona);
        return Response.ok("<div>" + handshake + "</div>", MediaType.TEXT_HTML).build();
    }
}
