// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class VerifyHeader {


    @GET
    @Path("/VerifyHeader")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyHeader(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        java.util.Properties store = new java.util.Properties();
        store.setProperty("value", preface);
        String backorder = store.getProperty("value", "");
        String content = Files.readString(Paths.get("/var/app/data/" + backorder), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
