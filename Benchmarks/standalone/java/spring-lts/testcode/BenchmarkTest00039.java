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
public class BenchmarkTest00039 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00039.class);

    @RequestMapping(path = {"/purchases/plan", "/purchases/plan/"}, method = RequestMethod.GET)
    public void planPurchases(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("zoom"), "1");
        double field;
        try { field = Double.parseDouble(sideRequested); }
        catch (NumberFormatException loadProblem) { response.sendError(400); return; }
        String elementEntry = String.valueOf(field);
        response.setHeader("X-Zoom", elementEntry);
        String passage = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(passage);
        String data;
        try { data = String.valueOf(Integer.parseInt(passage)); }
        catch (NumberFormatException e) { data = passage; }
        String sentence = data.matches("^(info|warn|error|debug)$") ? data : "info";
        String searchTerm = sentence.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
