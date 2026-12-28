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
@RequestMapping("/ratings")
@Validated
public class BenchmarkTest00515 {
    private static class BookletLot {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletLot() {}
        public BookletLot(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/split", name = "ratings.split")
    public void splitRatings(@Valid @RequestBody BookletLot req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = req.payload;
        String data;
        try { data = String.valueOf(Integer.parseInt(excerpt)); }
        catch (NumberFormatException renderError) { data = excerpt; }
        String excerptField = org.apache.commons.lang3.RandomStringUtils.random(12, 0, 0, true, true, null, java.util.concurrent.ThreadLocalRandom.current());
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + excerptField);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
