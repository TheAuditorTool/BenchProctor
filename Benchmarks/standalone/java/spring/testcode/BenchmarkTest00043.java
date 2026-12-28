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
public class BenchmarkTest00043 {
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

    @RequestMapping(path = {"/listings/submit", "/listings/submit/"}, method = RequestMethod.POST)
    public void submitListings(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        String data = java.util.Optional.ofNullable(segment).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> segment);
        javax.crypto.Mac subjectBatch = javax.crypto.Mac.getInstance("HmacSHA256");
        subjectBatch.init(new javax.crypto.spec.SecretKeySpec(System.getenv("DIGEST_KEY").getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        java.io.InputStream caption = new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        subjectBatch.update(caption.readAllBytes());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(subjectBatch.doFinal()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
