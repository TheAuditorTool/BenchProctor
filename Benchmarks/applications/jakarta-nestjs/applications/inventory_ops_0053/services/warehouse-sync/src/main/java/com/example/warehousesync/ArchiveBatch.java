// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ArchiveBatch {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveBatch(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = referer != null ? referer : "";
        java.util.Map.Entry<String, Boolean> kv = preface.startsWith("\uFEFF") ? java.util.Map.entry(preface.substring(1), true) : java.util.Map.entry(preface, false);
        String backorder = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        Runtime.getRuntime().exec(new String[]{"echo", backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
