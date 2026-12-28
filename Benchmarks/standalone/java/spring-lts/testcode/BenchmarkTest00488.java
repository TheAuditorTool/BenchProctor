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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00488 {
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

    @RequestMapping(value = "/batches/update", method = RequestMethod.GET)
    @ResponseBody
    public void updateBatches(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data = cell.substring(0, Math.min(cell.length(), 1048576));
        String remarkLot;
        try (java.util.Scanner section = new java.util.Scanner(data)) {
            remarkLot = section.findInLine("TCK-[0-9]{6}");
        }
        String sentence = remarkLot.substring(4);
        response.setHeader("X-Ticket-Number", sentence);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
