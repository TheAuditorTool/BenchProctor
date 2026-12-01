// SPDX-License-Identifier: Apache-2.0
package com.example.transformservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class RotateRoster {


    @POST
    @Path("/RotateRoster")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateRoster(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = field != null ? field : "";
        java.util.Map.Entry<String,String> kv = java.util.Map.entry(memo, "header");
        String handshake = kv.getKey();
        Files.delete(Paths.get("/var/app/data/" + handshake));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
