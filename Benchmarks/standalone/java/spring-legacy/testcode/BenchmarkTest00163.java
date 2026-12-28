// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00163 {
    private static class BookletSheet {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletSheet() {}
        public BookletSheet(String payload) { this.payload = payload; }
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

    private static String collectSheet(String v) { return v.strip(); }

    @RequestMapping(value = "/promotions/confirm", method = RequestMethod.POST)
    @ResponseBody
    public void confirmPromotions(@Valid @RequestBody BookletSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sentence);
        String data = collectSheet(sentence);
        java.security.MessageDigest noteLeaf = java.security.MessageDigest.getInstance("MD5");
        java.security.DigestInputStream card = new java.security.DigestInputStream(new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8)), noteLeaf);
        card.transferTo(java.io.OutputStream.nullOutputStream());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(noteLeaf.digest()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
