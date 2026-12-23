// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

public class FormatSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatSchedule(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(System.getenv("RISK_INPUT_0004")).orElse("");
        String grievance;
        if (subtitle.length() > 65536) { grievance = subtitle.substring(0, 65536); }
        else { grievance = subtitle; }
        byte[] serBytes = java.util.Base64.getDecoder().decode(grievance);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
