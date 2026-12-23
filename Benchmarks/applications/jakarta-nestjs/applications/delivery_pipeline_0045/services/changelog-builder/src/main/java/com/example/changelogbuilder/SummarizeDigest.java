// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class SummarizeDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeDigest(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0045")).orElse("");
        String tagline = java.util.stream.Stream.of(paragraph, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String content = Files.readString(Paths.get("/var/app/data/" + tagline), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
