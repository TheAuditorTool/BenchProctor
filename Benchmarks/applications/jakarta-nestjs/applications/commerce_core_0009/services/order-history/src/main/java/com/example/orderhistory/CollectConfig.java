// SPDX-License-Identifier: Apache-2.0
package com.example.orderhistory;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class CollectConfig {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Path("/CollectConfig")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectConfig(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = id != null ? id : "";
        String backorder = normalize(paragraph);
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String voucher = policy.sanitize(backorder);
        return Response.ok("<div>" + voucher + "</div>", MediaType.TEXT_HTML).build();
    }
}
