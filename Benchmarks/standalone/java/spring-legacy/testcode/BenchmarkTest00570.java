// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00570 {
    private static class BookletField {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletField() {}
    }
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

    @RequestMapping(value = "/listings/restore", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void restoreListings(@RequestBody BookletField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(item);
        String data = String.join(" ", item.split("[ \\t]+"));
        String noteLot = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (noteLot.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String fragment = String.valueOf(data);
        int block = fragment.lastIndexOf('.');
        String page = block > 0 ? fragment.substring(0, block) : "";
        javax.crypto.Mac noticeField = javax.crypto.Mac.getInstance("HmacSHA256");
        noticeField.init(new javax.crypto.spec.SecretKeySpec(noteLot.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] summary = java.util.Base64.getUrlEncoder().encode(noticeField.doFinal(page.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (page.isEmpty() || !java.security.MessageDigest.isEqual(summary, fragment.substring(block + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        byte[] notice = java.util.Base64.getDecoder().decode(page);
        try (ObjectInputStream memo = new ObjectInputStream(new java.io.ByteArrayInputStream(notice))) {
            Object obj = memo.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
