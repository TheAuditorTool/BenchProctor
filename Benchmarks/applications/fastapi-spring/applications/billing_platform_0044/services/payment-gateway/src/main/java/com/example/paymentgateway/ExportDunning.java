// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
@RequestMapping(path = "/ExportDunning", name = "ExportDunning")
class ExportDunning {


    @GetMapping
    public void exportDunning(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = authorization != null ? authorization : "";
        String payloadKey = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (payloadKey.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String signedPayload = String.valueOf(paragraph);
        int payloadDot = signedPayload.lastIndexOf('.');
        String dunning = payloadDot > 0 ? signedPayload.substring(0, payloadDot) : "";
        javax.crypto.Mac payloadMac = javax.crypto.Mac.getInstance("HmacSHA256");
        payloadMac.init(new javax.crypto.spec.SecretKeySpec(payloadKey.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] expectedTag = java.util.Base64.getUrlEncoder().encode(payloadMac.doFinal(dunning.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (dunning.isEmpty() || !java.security.MessageDigest.isEqual(expectedTag, signedPayload.substring(payloadDot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        byte[] serBytes = java.util.Base64.getDecoder().decode(dunning);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
