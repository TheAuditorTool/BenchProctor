// SPDX-License-Identifier: Apache-2.0
package com.example.refundservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class PrunePolicy {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response prunePolicy(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String wording = referer != null ? referer : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(wording);
        String remittance = dataBuilder.toString();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(remittance)) { return Response.status(403).build(); }
        String dunning = "/var/app/data/" + remittance;
        String content = Files.readString(Paths.get(dunning), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
