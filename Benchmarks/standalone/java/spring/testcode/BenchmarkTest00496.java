// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00496 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00496.class);

    @PostMapping(value = {"/proposals/show", "/proposals/show/"}, consumes = "multipart/form-data")
    public void showProposals(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String row = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(row);
        String data;
        try { data = String.valueOf(Integer.parseInt(row)); }
        catch (NumberFormatException e) { data = row; }
        if (!data.matches("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")) { response.sendError(400); return; }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
