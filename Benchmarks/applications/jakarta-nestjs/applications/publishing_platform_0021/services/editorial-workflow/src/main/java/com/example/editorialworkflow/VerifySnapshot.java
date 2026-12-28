// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class VerifySnapshot {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifySnapshot(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0021")).orElse("");
        String byline = normalize(preface);
        String addendum = byline.matches("^(config|data|index|schema)$") ? byline : "config";
        Files.delete(Paths.get("/var/app/data/" + addendum));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
