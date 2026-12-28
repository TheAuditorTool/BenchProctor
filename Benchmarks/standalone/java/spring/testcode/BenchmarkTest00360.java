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
@RequestMapping("/itineraries")
@Validated
public class BenchmarkTest00360 {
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

    @PostMapping(value = "/transfer", name = "itineraries.transfer")
    public void transferItineraries(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Sort");
        if (sideRequested != null) {
            String memo = sideRequested.matches("^(config|data|index|schema)$") ? sideRequested : "config";
            response.setHeader("X-Sort", memo);
        }
        String pageRow = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pageRow);
        java.util.Map.Entry<String, Boolean> card = pageRow.startsWith("\uFEFF") ? java.util.Map.entry(pageRow.substring(1), true) : java.util.Map.entry(pageRow, false);
        String data = card.getValue() ? card.getKey().strip() : card.getKey();
        String cell = Files.readString(Paths.get("/var/app/data/" + data), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(cell.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
