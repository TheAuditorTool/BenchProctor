// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/invoices")
@Validated
public class BenchmarkTest00039 {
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

    @PostMapping(value = "/approve", name = "invoices.approve", consumes = "multipart/form-data")
    public void approveInvoices(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data = java.util.Optional.ofNullable(phrase).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> phrase);
        byte[] elementLeaf = new byte[12]; new java.security.SecureRandom().nextBytes(elementLeaf);
        javax.crypto.Cipher chunkStrip = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator memoLeaf = javax.crypto.KeyGenerator.getInstance("AES");
        memoLeaf.init(256);
        javax.crypto.SecretKey sheetPanel = memoLeaf.generateKey();
        chunkStrip.init(javax.crypto.Cipher.ENCRYPT_MODE, sheetPanel, new javax.crypto.spec.GCMParameterSpec(128, elementLeaf));
        byte[] listingBlock = chunkStrip.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(listingBlock));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
