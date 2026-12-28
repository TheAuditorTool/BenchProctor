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
public class BenchmarkTest00036 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00036.class);

    @PostMapping(path="/articles/restore", consumes="multipart/form-data")
    public void restoreArticles(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("scale");
        if (sideRequested != null) {
            double extent;
            try { extent = Double.parseDouble(sideRequested); }
            catch (NumberFormatException lookupFailure) { response.sendError(400); return; }
            String sampleItem = String.valueOf(extent);
            response.setHeader("X-Scale", sampleItem);
        }
        String part = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data;
        try { data = String.valueOf(Integer.parseInt(part)); }
        catch (NumberFormatException e) { data = part; }
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { response.sendError(400); return; }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
