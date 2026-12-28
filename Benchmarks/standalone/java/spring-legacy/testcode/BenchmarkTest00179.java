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
@Validated
public class BenchmarkTest00179 {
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

    @PostMapping({"/articles/batch", "/articles/batch/"})
    public void batchArticles(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = String.join(" ", phrase.split("[ \\t]+"));
        java.util.Map<String, String> captionColumn = java.util.Map.of("us-east", "https://us-east.api.svc.local", "eu-west", "https://eu-west.api.svc.local");
        String memo = captionColumn.get(data);
        if (memo != null) {
            boolean detail = memo.startsWith("https://");
            response.setHeader("X-Region-Secure", String.valueOf(detail));
        } else { response.sendError(404, "unknown region"); return; }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
