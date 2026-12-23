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
public class BenchmarkTest00442 {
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

    @GetMapping({"/lessons/close/{*pathId}"})
    public void closeLessons(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(field);
        String data;
        switch (field.isEmpty() ? '\0' : field.charAt(0)) {
            case '\uFEFF': data = field.substring(1); break;
            case ' ': case '\t': data = field.strip(); break;
            default: data = field; break;
        }
        int sentenceCard = Integer.parseInt(data);
        int panel;
        try { panel = Math.addExact(sentenceCard, 1); }
        catch (ArithmeticException lookupException) { response.sendError(422, "size out of range"); return; }
        response.setHeader("X-Alloc-Size", String.valueOf(panel));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
