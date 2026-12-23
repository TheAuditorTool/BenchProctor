// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00261 {
    @InitBinder
    public void restrictBinding(WebDataBinder binder) {
        binder.setDisallowedFields("id");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleFailure(Exception ex) throws Exception {
        if (ex instanceof ServletException || ex instanceof ResponseStatusException || ex instanceof HttpMessageNotReadableException
                || ex instanceof TypeMismatchException || ex instanceof MethodArgumentNotValidException) {
            throw ex;
        }
        return ResponseEntity.status(500).body("request failed");
    }

    @RequestMapping(value = "/invoices/lock", method = RequestMethod.GET)
    @ResponseBody
    public void lockInvoices(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = sessionToken != null ? sessionToken : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(notice);
        java.util.Properties rowPiece = new java.util.Properties();
        rowPiece.setProperty("value", "");
        java.util.Properties page = new java.util.Properties(rowPiece);
        if (!notice.isBlank()) { page.setProperty("value", notice); }
        String data = page.getProperty("value");
        String item = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (item.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String memo = String.valueOf(data);
        int paragraphCard = memo.lastIndexOf('.');
        String fragment = paragraphCard > 0 ? memo.substring(0, paragraphCard) : "";
        javax.crypto.Mac summary = javax.crypto.Mac.getInstance("HmacSHA256");
        summary.init(new javax.crypto.spec.SecretKeySpec(item.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] block = java.util.Base64.getUrlEncoder().encode(summary.doFinal(fragment.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (fragment.isEmpty() || !java.security.MessageDigest.isEqual(block, memo.substring(paragraphCard + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(fragment));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
