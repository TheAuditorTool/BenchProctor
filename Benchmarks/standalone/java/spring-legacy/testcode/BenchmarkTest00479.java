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
public class BenchmarkTest00479 {
    private static class BookletItem {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletItem() {}
        public BookletItem(String payload) { this.payload = payload; }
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00479.class);

    @RequestMapping(value = "/pickups/track", method = RequestMethod.POST)
    @ResponseBody
    public void trackPickups(@Valid @RequestBody BookletItem req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String chunk = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunk);
        String data;
        switch (chunk.isEmpty() ? '\0' : chunk.charAt(0)) {
            case '\uFEFF': data = chunk.substring(1); break;
            case ' ': case '\t': data = chunk.strip(); break;
            default: data = chunk; break;
        }
        if (!data.matches("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")) { response.sendError(400); return; }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
