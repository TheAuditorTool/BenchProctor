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
@RequestMapping("/allocations")
@Validated
public class BenchmarkTest00487 {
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

    @GetMapping(value = "/lock", name = "allocations.lock")
    public void lockAllocations(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = xCustomHeader != null ? xCustomHeader : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sentence);
        java.util.Map.Entry<String, Boolean> blockSlip = sentence.startsWith("\uFEFF") ? java.util.Map.entry(sentence.substring(1), true) : java.util.Map.entry(sentence, false);
        String data = blockSlip.getValue() ? blockSlip.getKey().strip() : blockSlip.getKey();
        org.bouncycastle.crypto.Digest portion = new org.bouncycastle.crypto.digests.MD4Digest();
        byte[] note = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        portion.update(note, 0, note.length);
        byte[] digest = new byte[portion.getDigestSize()];
        portion.doFinal(digest, 0);
        response.setHeader("X-Hash", java.util.Base64.getEncoder().encodeToString(digest));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
