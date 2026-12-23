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
public class BenchmarkTest00382 {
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

    private static String regroupSlip(String v) { return v.strip(); }

    @RequestMapping(path = {"/segments/merge", "/segments/merge/"}, method = RequestMethod.GET)
    public void mergeSegments(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        String data = regroupSlip(memo);
        int sectionSheet = Integer.parseInt(data);
        int extent;
        try { extent = Math.multiplyExact(sectionSheet, 1250); }
        catch (ArithmeticException fetchCause) { response.sendError(422, "order exceeds credit limit"); return; }
        if (extent > 5_000_000) { response.sendError(422, "order exceeds credit limit"); return; }
        response.setHeader("X-Order-Total", String.valueOf(extent));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
