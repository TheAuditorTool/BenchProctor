// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class PruneToken {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneToken(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = fileDetail.getFileName();
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(subtitle);
        String persona = captured.matches() ? captured.group(1) : "";
        String payloadKey = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (payloadKey.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String signedPayload = String.valueOf(persona);
        int payloadDot = signedPayload.lastIndexOf('.');
        String excerpt = payloadDot > 0 ? signedPayload.substring(0, payloadDot) : "";
        javax.crypto.Mac payloadMac = javax.crypto.Mac.getInstance("HmacSHA256");
        payloadMac.init(new javax.crypto.spec.SecretKeySpec(payloadKey.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] expectedTag = java.util.Base64.getUrlEncoder().encode(payloadMac.doFinal(excerpt.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (excerpt.isEmpty() || !java.security.MessageDigest.isEqual(expectedTag, signedPayload.substring(payloadDot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(excerpt));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
