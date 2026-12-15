// SPDX-License-Identifier: Apache-2.0
package com.example.redactionservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

public class ValidateRedaction {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateRedaction(@Valid UserInput req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = req.payload;
        java.util.Map.Entry<String, Boolean> kv = note.startsWith("\uFEFF") ? java.util.Map.entry(note.substring(1), true) : java.util.Map.entry(note, false);
        String addendum = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + addendum), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
