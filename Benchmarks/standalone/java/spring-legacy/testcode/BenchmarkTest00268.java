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
@RequestMapping("/forecasts")
@Validated
public class BenchmarkTest00268 {
    private static class JournalTile {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalTile() {}
        public JournalTile(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/lock", name = "forecasts.lock")
    public void lockForecasts(@Valid @RequestBody JournalTile req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = req.payload;
        String data;
        switch (memo.isEmpty() ? '\0' : memo.charAt(0)) {
            case '\uFEFF': data = memo.substring(1); break;
            case ' ': case '\t': data = memo.strip(); break;
            default: data = memo; break;
        }
        java.nio.file.Path contentEntry = java.nio.file.Paths.get(data).getParent();
        int paragraph = contentEntry.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(paragraph));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
