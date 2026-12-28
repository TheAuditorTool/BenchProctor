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
@RequestMapping("/trainings")
@Validated
public class BenchmarkTest00050 {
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

    @GetMapping(value = "/summarize/{*pathId}", name = "trainings.summarize")
    public void summarizeTrainings(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String card = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(card);
        java.io.StringWriter clauseField = new java.io.StringWriter();
        new java.io.PrintWriter(clauseField).printf("%s", card);
        String data = clauseField.toString();
        org.bouncycastle.crypto.Digest element = new org.bouncycastle.crypto.digests.MD4Digest();
        byte[] detail = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        element.update(detail, 0, detail.length);
        byte[] digest = new byte[element.getDigestSize()];
        element.doFinal(digest, 0);
        response.setHeader("X-Hash", java.util.Base64.getEncoder().encodeToString(digest));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
