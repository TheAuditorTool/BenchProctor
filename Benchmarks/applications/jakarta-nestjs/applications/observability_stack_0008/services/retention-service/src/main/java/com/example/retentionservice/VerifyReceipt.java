// SPDX-License-Identifier: Apache-2.0
package com.example.retentionservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class VerifyReceipt {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyReceipt(@FormDataParam("upload") org.glassfish.jersey.media.multipart.FormDataContentDisposition uploadDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(uploadDetail.getFileName()).orElse("");
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties box = new java.util.Properties(fieldDefaults);
        if (!preface.isBlank()) { box.setProperty("value", preface); }
        String gauge = box.getProperty("value");
        String cohort = gauge.matches("^(config|data|index|schema)$") ? gauge : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + cohort), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
