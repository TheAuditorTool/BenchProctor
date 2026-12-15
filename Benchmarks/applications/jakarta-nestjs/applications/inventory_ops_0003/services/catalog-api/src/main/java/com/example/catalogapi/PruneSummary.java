// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class PruneSummary {


    @GET
    @Path("/PruneSummary")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneSummary(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = java.util.Optional.ofNullable(System.getenv("INVENTORY_INPUT_0003")).orElse("");
        String restock = java.util.Arrays.stream(notice.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        if (!restock.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        String content = Files.readString(Paths.get("/var/app/data/" + restock), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
