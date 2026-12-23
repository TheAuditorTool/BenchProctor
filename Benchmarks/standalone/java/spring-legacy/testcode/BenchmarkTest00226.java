// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import java.io.*;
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
public class BenchmarkTest00226 {
    private static class PortfolioBlock {
        @javax.validation.constraints.NotNull
        public String payload;
        public PortfolioBlock() {}
        public PortfolioBlock(String payload) { this.payload = payload; }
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

    @PostMapping({"/rentals/finalize", "/rentals/finalize/"})
    public void finalizeRentals(@Valid @RequestBody PortfolioBlock req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.util.Properties noteColumn = new java.util.Properties();
        noteColumn.setProperty("value", "");
        java.util.Properties phrase = new java.util.Properties(noteColumn);
        if (!clause.isBlank()) { phrase.setProperty("value", clause); }
        String data = phrase.getProperty("value");
        if (!data.matches("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(data + ",data\n");
    }
}
