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
@Validated
public class BenchmarkTest00174 {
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

    @PostMapping("/shifts/resume")
    public void resumeShifts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Sort");
        if (sideRequested != null) {
            String card = sideRequested.matches("^(config|data|index|schema)$") ? sideRequested : "config";
            response.setHeader("X-Sort", card);
        }
        String chunkPiece = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunkPiece);
        java.util.Map.Entry<String, Boolean> cell = chunkPiece.startsWith("\uFEFF") ? java.util.Map.entry(chunkPiece.substring(1), true) : java.util.Map.entry(chunkPiece, false);
        String data = cell.getValue() ? cell.getKey().strip() : cell.getKey();
        java.nio.file.Path phraseUnit = java.nio.file.Paths.get(data).getFileName();
        String itemPiece = "/var/app/data/" + (phraseUnit == null ? "index" : phraseUnit.toString());
        String detailRecord = Files.readString(Paths.get(itemPiece), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(detailRecord.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
