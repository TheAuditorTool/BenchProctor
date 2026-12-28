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
@RequestMapping("/trips")
@Validated
public class BenchmarkTest00356 {
    private static class DossierField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public DossierField() {}
        public DossierField(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/close", name = "trips.close")
    public void closeTrips(@Valid @RequestBody DossierField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(remark);
        String data = String.join(" ", remark.split("[ \\t]+"));
        java.util.Set<String> contentExtent = java.util.Set.of("ls", "cat", "date", "echo");
        if (!contentExtent.contains(data)) { response.sendError(403); return; }
        java.util.List<Process> element = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder(data), new ProcessBuilder("cut", "-d:", "-f1")));
        element.get(element.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
