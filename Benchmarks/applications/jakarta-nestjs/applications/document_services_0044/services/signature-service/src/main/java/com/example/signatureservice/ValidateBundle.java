// SPDX-License-Identifier: Apache-2.0
package com.example.signatureservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ValidateBundle {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateBundle(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> edge = phrase.startsWith("\uFEFF") ? java.util.Map.entry(phrase.substring(1), true) : java.util.Map.entry(phrase, false);
        String dossier = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        String addendum = dossier.matches("^(plain|markdown|html|text)$") ? dossier : "plain";
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(addendum);
        profilePage.append("</section>");
        return Response.ok(profilePage.toString(), MediaType.TEXT_HTML).build();
    }
}
