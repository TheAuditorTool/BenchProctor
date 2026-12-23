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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00402 {
    private static class BookletPiece {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletPiece() {}
        public BookletPiece(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/grants/create", method = RequestMethod.POST)
    @ResponseBody
    public void createGrants(@Valid @RequestBody BookletPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = phrase;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        if (!data.matches("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")) { response.sendError(400); return; }
        System.err.println("user action: " + data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
