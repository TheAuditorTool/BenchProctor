// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00225 {
    private static class ChronicleSheet {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ChronicleSheet() {}
        public ChronicleSheet(String payload) { this.payload = payload; }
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00225.class);

    @PostMapping({"/claims/schedule", "/claims/schedule/"})
    public void scheduleClaims(@Valid @RequestBody ChronicleSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("layout"), "all");
        record ChronicleBlock(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String sideValue) {}
        jakarta.validation.Validator subject = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!subject.validate(new ChronicleBlock(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setHeader("X-Layout", sideRequested);
        String cardPiece = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cardPiece);
        java.util.function.Function<String,String> caption = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = caption.apply(cardPiece);
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
