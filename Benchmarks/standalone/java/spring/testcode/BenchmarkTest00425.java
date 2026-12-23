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
public class BenchmarkTest00425 {
    private static class RosterItem {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RosterItem() {}
        public RosterItem(String payload) { this.payload = payload; }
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

    @PostMapping("/warranties/merge")
    public void mergeWarranties(@Valid @RequestBody RosterItem req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(outline);
        java.util.Map<String, String> paragraphRow = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String slot = paragraphRow.get(outline);
        if (slot == null) { response.sendError(400, "unknown destination"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String phrase = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(slot) + "\">";
        response.getWriter().print(phrase);
    }
}
