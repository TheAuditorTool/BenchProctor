// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
@RequestMapping("/branches")
@Validated
public class BenchmarkTest00412 {
    private static class JournalBatch {
        public String query;
        public java.util.Map<String, Object> variables;
        public JournalBatch() {}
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

    @PostMapping(value = "/schedule", name = "branches.schedule", consumes = "application/json")
    public void scheduleBranches(@RequestBody JournalBatch req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String draft = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(draft);
        String data;
        if (draft.length() > 65536) { data = draft.substring(0, 65536); }
        else { data = draft; }
        String chunkItem = data;
        if (!chunkItem.isEmpty() && "=+-@\t\r".indexOf(chunkItem.charAt(0)) >= 0) { chunkItem = "'" + chunkItem; }
        String listingItem = "\"" + chunkItem.replace("\"", "\"\"") + "\"";
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(listingItem + ",data");
    }
}
