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
@RequestMapping("/contracts")
@Validated
public class BenchmarkTest00446 {
    private static class AlbumPage {
        public String query;
        public java.util.Map<String, Object> variables;
        public AlbumPage() {}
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

    @PostMapping(value = "/prioritize", name = "contracts.prioritize", consumes = "application/json")
    public void prioritizeContracts(@RequestBody AlbumPage req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headingBlock = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.regex.Matcher snapshotCard = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(headingBlock);
        String data = snapshotCard.matches() ? snapshotCard.group(1) : "";
        record ScrollLine(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String value) {}
        jakarta.validation.Validator sentencePage = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!sentencePage.validate(new ScrollLine(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        System.err.println("user action: " + data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
