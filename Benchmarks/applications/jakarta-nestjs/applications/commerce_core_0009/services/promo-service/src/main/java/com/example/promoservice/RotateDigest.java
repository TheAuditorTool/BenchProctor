// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class RotateDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateDigest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = userAgent != null ? userAgent : "";
        String backorder;
        if (paragraph.length() > 65536) { backorder = paragraph.substring(0, 65536); }
        else { backorder = paragraph; }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(backorder)) { return Response.status(403).build(); }
        String voucher = "/var/app/data/" + backorder;
        return Response.ok(new java.io.File(voucher), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
