// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class ExportThreshold {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportThreshold(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = multipartField != null ? multipartField : "";
        String persona = java.util.stream.Stream.of(passage, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String caption = destinations.get(persona);
        if (caption == null) { return Response.status(400).entity("unknown destination").build(); }
        String socketRaw = String.valueOf(caption);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
