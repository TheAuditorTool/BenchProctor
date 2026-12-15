// SPDX-License-Identifier: Apache-2.0
package com.example.transformservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class BuildProfile {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildProfile(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(passage);
        String handshake = captured.matches() ? captured.group(1) : "";
        String payloadKey = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (payloadKey.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String signedPayload = String.valueOf(handshake);
        int payloadDot = signedPayload.lastIndexOf('.');
        String caption = payloadDot > 0 ? signedPayload.substring(0, payloadDot) : "";
        javax.crypto.Mac payloadMac = javax.crypto.Mac.getInstance("HmacSHA256");
        payloadMac.init(new javax.crypto.spec.SecretKeySpec(payloadKey.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] expectedTag = java.util.Base64.getUrlEncoder().encode(payloadMac.doFinal(caption.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (caption.isEmpty() || !java.security.MessageDigest.isEqual(expectedTag, signedPayload.substring(payloadDot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        org.yaml.snakeyaml.LoaderOptions batchOptions = new org.yaml.snakeyaml.LoaderOptions();
        batchOptions.setTagInspector(tag -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(batchOptions));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(caption)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
