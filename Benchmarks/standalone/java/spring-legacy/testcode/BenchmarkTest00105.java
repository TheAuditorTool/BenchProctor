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
public class BenchmarkTest00105 {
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

    @PostMapping("/credits/batch")
    public void batchCredits(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String draft = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(draft);
        java.util.Properties passagePanel = new java.util.Properties();
        passagePanel.setProperty("value", "");
        java.util.Properties slot = new java.util.Properties(passagePanel);
        if (!draft.isBlank()) { slot.setProperty("value", draft); }
        String data = slot.getProperty("value");
        if (!data.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        request.getSession().setAttribute("displayName", data);
        String sheet = String.valueOf(request.getSession().getAttribute("displayName"));
        response.getWriter().print("{\"greetingLength\":" + sheet.length() + "}");
    }
}
