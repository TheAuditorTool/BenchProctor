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
@RequestMapping("/drivers")
@Validated
public class BenchmarkTest00446 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00446.class);

    @PostMapping(value = "/reopen", name = "drivers.reopen", consumes = "multipart/form-data")
    public void reopenDrivers(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("scale");
        if (sideRequested != null) {
            double text;
            try { text = Double.parseDouble(sideRequested); }
            catch (NumberFormatException serviceIssue) { response.sendError(400); return; }
            String sectionExtent = String.valueOf(text);
            response.setHeader("X-Scale", sectionExtent);
        }
        String sample = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data;
        try { data = String.valueOf(Integer.parseInt(sample)); }
        catch (NumberFormatException e) { data = sample; }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
