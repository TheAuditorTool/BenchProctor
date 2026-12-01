// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class LoadStatement {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Path("/LoadStatement")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadStatement(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = xForwardedFor != null ? xForwardedFor : "";
        String remittance = normalize(remark);
        String arrears = org.owasp.encoder.Encode.forHtml(remittance);
        String streamedHtml = "<div class=\"comment\">" + arrears + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
