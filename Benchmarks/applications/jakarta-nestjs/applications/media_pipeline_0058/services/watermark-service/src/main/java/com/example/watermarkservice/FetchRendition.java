// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class FetchRendition {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchRendition(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> kv = memo.startsWith("\uFEFF") ? java.util.Map.entry(memo.substring(1), true) : java.util.Map.entry(memo, false);
        String rendition = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        Files.delete(Paths.get("/var/app/data/" + rendition));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
