// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class EnrichLedger {


    @GET
    @Path("/EnrichLedger")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichLedger(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        java.util.Map.Entry<String,String> kv = java.util.Map.entry(excerpt, "query");
        String persona = kv.getKey();
        String content = Files.readString(Paths.get("/var/app/data/" + persona), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
