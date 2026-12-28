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

@RestController
@RequestMapping("/categories")
@Validated
public class BenchmarkTest00165 {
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

    @GetMapping(value = "/reschedule", name = "categories.reschedule")
    public void rescheduleCategories(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snapshot = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        String data = java.util.Arrays.stream(snapshot.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac subjectPanel = javax.crypto.Mac.getInstance("HmacSHA256");
        subjectPanel.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] sheet = subjectPanel.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] caption = subjectPanel.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] extent = new byte[16]; new java.security.SecureRandom().nextBytes(extent);
        javax.crypto.Cipher sampleEntry = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        sampleEntry.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(sheet, "AES"), new javax.crypto.spec.IvParameterSpec(extent));
        byte[] sealed = sampleEntry.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac content = javax.crypto.Mac.getInstance("HmacSHA256");
        content.init(new javax.crypto.spec.SecretKeySpec(caption, "HmacSHA256"));
        content.update(extent);
        byte[] summaryLine = content.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(summaryLine));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
