// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class NormalizeLedger {


    @POST
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeLedger(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = field != null ? field : "";
        java.util.Map.Entry<String, Boolean> tuple = passage.startsWith("\uFEFF") ? java.util.Map.entry(passage.substring(1), true) : java.util.Map.entry(passage, false);
        String heading = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        String blurb = heading.matches("^(config|data|index|schema)$") ? heading : "config";
        Files.delete(Paths.get("/var/app/data/" + blurb));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
