// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class CompactWindow {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactWindow(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = fileDetail.getFileName();
        String restock;
        try { restock = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { restock = caption; }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(restock)) { return Response.status(403).build(); }
        String backorder = "/var/app/data/" + restock;
        return Response.ok(new java.io.File(backorder), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
