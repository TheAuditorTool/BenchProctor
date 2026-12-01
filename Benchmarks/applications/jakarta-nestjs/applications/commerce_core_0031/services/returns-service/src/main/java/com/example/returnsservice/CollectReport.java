// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class CollectReport {


    @POST
    @Path("/CollectReport")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectReport(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = rawBody != null ? rawBody : "";
        String voucher;
        if (remark.length() > 256) { voucher = remark.substring(0, 256); }
        else { voucher = remark; }
        String content = Files.readString(Paths.get("/var/app/data/" + voucher), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
