// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00277 {
    private static class AlbumLot {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public AlbumLot() {}
        public AlbumLot(String payload) { this.payload = payload; }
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

    @RequestMapping(path = {"/leases/rank", "/leases/rank/"}, method = RequestMethod.POST)
    public void rankLeases(@Valid @RequestBody AlbumLot req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(part);
        com.fasterxml.jackson.databind.JsonNode phraseStrip = new com.fasterxml.jackson.databind.ObjectMapper().readTree(part);
        String data = phraseStrip.path("value").asText();
        System.err.println("user action: " + data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
