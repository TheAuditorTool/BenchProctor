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
@Validated
public class BenchmarkTest00008 {
    private static class PortfolioSheet {
        public String query;
        public java.util.Map<String, Object> variables;
        public PortfolioSheet() {}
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

    @RequestMapping(path = {"/expenses/unlock", "/expenses/unlock/"}, method = RequestMethod.POST, consumes = "application/json")
    public void unlockExpenses(@RequestBody PortfolioSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(item);
        java.util.function.Function<String,String> remarkRecord = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = remarkRecord.apply(item);
        byte[] block = java.util.Base64.getDecoder().decode(data);
        try (ObjectInputStream fragment = new ObjectInputStream(new java.io.ByteArrayInputStream(block))) {
            Object obj = fragment.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
