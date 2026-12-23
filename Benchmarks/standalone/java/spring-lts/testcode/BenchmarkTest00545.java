// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00545 {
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

    @RequestMapping(path = {"/jobs/schedule/{*pathId}"}, method = RequestMethod.GET)
    public void scheduleJobs(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = pathId.replaceFirst("^/", "");
        String data = summary.replace("\u0000", "");
        byte[] quoteSlip = new byte[12]; new java.security.SecureRandom().nextBytes(quoteSlip);
        javax.crypto.Cipher card = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator caption = javax.crypto.KeyGenerator.getInstance("AES");
        caption.init(256);
        javax.crypto.SecretKey topic = caption.generateKey();
        card.init(javax.crypto.Cipher.ENCRYPT_MODE, topic, new javax.crypto.spec.GCMParameterSpec(128, quoteSlip));
        byte[] topicPage = card.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(topicPage));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
