// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import javax.validation.Valid;

public class EnrichSchedule {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichSchedule(@Valid UserInput req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = req.payload;
        java.util.Map.Entry<String, Boolean> entry = synopsis.startsWith("\uFEFF") ? java.util.Map.entry(synopsis.substring(1), true) : java.util.Map.entry(synopsis, false);
        String citation = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String preface = citation.matches("^(config|data|index|schema)$") ? citation : "config";
        Files.delete(Paths.get("/var/app/data/" + preface));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
