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
public class BenchmarkTest00485 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00485.class);

    @RequestMapping(value = "/vehicles/rate/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void rateVehicles(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topicBatch = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(topicBatch);
        java.util.regex.Matcher clause = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(topicBatch);
        String data = clause.matches() ? clause.group(1) : "";
        record ChronicleRow(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String notice) {}
        jakarta.validation.Validator summaryPanel = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!summaryPanel.validate(new ChronicleRow(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
