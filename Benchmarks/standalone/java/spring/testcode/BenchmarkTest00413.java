// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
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
@RequestMapping("/lots")
@Validated
public class BenchmarkTest00413 {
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

    @GetMapping(value = "/split", name = "lots.split")
    public void splitLots(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("cover");
        if (sideRequested != null) {
            java.nio.file.Path strip = java.nio.file.Paths.get(sideRequested).getFileName();
            String sideCheckedPath = "/var/app/data/" + (strip == null ? "index" : strip.toString());
            response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String memoColumn = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memoColumn);
        String data = String.join(" ", memoColumn.split("[ \\t]+"));
        Files.delete(Paths.get("/var/app/data/" + data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
