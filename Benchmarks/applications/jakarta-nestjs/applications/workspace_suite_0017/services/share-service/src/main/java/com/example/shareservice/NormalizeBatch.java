// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class NormalizeBatch {


    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeBatch(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        java.util.Map.Entry<String, Boolean> entry = phrase.startsWith("\uFEFF") ? java.util.Map.entry(phrase.substring(1), true) : java.util.Map.entry(phrase, false);
        String footnote = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.nio.file.Path baseName = java.nio.file.Paths.get(footnote).getFileName();
        String memo = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(memo));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
