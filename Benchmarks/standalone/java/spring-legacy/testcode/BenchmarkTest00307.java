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
@RequestMapping("/coupons")
@Validated
public class BenchmarkTest00307 {
    private static class JournalRow {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalRow() {}
        public JournalRow(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/duplicate", name = "coupons.duplicate")
    public void duplicateCoupons(@Valid @RequestBody JournalRow req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        java.util.Map<String, String> panelBatch = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        panelBatch.putAll(java.util.Map.of("value", sentence));
        String data = panelBatch.get("value");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("help"), "/");
        if (!sideRequested.startsWith("/") || sideRequested.startsWith("//") || sideRequested.indexOf('\\') >= 0 || sideRequested.chars().anyMatch(field -> field <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        new org.springframework.web.servlet.view.RedirectView(data).render(java.util.Map.of(), request, response);
    }
}
