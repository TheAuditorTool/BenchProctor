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

@RestController
@RequestMapping("/surveys")
@Validated
public class BenchmarkTest00285 {
    private static class BookletPiece {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletPiece() {}
        public BookletPiece(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/activate", name = "surveys.activate")
    public void activateSurveys(@Valid @RequestBody BookletPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = req.payload;
        String data = java.util.stream.Stream.of(remark, "default").filter(chunkRow -> !chunkRow.isBlank()).findFirst().orElse("");
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(data)), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
