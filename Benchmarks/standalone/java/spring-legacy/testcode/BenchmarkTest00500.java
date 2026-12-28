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
public class BenchmarkTest00500 {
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

    @GetMapping({"/contracts/review", "/contracts/review/"})
    public void reviewContracts(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(phrase);
        java.io.StringWriter segmentColumn = new java.io.StringWriter();
        new java.io.PrintWriter(segmentColumn).printf("%s", phrase);
        String data = segmentColumn.toString();
        String paragraph;
        try (java.util.Scanner posting = new java.util.Scanner(data)) {
            paragraph = posting.findInLine("TCK-[0-9]{6}");
        }
        String slot = paragraph.substring(4);
        response.setHeader("X-Ticket-Number", slot);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
