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
public class BenchmarkTest00519 {
    private static class ScrollPiece {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollPiece() {}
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

    @RequestMapping(path = {"/carriers/plan", "/carriers/plan/"}, method = RequestMethod.POST, consumes = "application/json")
    public void planCarriers(@RequestBody ScrollPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Region"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        response.setHeader("X-Region", sideRequested);
        String card = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(card);
        String data = String.join(" ", card.split("[ \\t]+"));
        double elementCard;
        try { elementCard = Double.parseDouble(data); }
        catch (NumberFormatException taskProblem) { response.sendError(400); return; }
        String posting = String.valueOf(elementCard);
        java.util.Map<String, Object> noticePage = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (noticePage == null) {
            noticePage = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", noticePage);
        }
        noticePage.putAll(java.util.Map.of("displayName", posting));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
