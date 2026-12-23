// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class EnrichSchedule {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichSchedule(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = multipartField != null ? multipartField : "";
        String backorder;
        try { backorder = String.valueOf(Integer.parseInt(preface)); }
        catch (NumberFormatException e) { backorder = preface; }
        return Response.ok(new java.io.File("/var/app/data/" + backorder), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
