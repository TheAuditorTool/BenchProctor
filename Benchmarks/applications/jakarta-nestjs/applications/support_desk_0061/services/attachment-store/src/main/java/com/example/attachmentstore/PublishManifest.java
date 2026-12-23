// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class PublishManifest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishManifest(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0061")).orElse("");
        String inquiry = java.util.Optional.ofNullable(preface).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> preface);
        Runtime.getRuntime().exec(new String[]{"echo", inquiry}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
