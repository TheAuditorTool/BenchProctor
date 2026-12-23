// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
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
public class BenchmarkTest00451 {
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

    @RequestMapping(value = "/patients/reopen", method = RequestMethod.GET)
    @ResponseBody
    public void reopenPatients(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String card = xForwardedFor != null ? xForwardedFor : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(card);
        java.util.Map<String, String> itemRow = java.util.Map.of("value", card);
        String data = itemRow.getOrDefault("value", "");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("manual"), "index.html");
        java.nio.file.Path block = java.nio.file.Paths.get(sideRequested).getFileName();
        String sideCheckedPath = "/var/app/data/" + (block == null ? "index" : block.toString());
        response.setHeader("X-Manual-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String quote = data.matches("^(config|data|index|schema)$") ? data : "config";
        String heading = Files.readString(Paths.get("/var/app/data/" + quote), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(heading.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
