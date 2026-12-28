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
public class BenchmarkTest00024 {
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

    @GetMapping({"/carriers/pause", "/carriers/pause/"})
    public void pauseCarriers(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String chunk = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String columnCard = chunk.indexOf(':') >= 0 ? chunk.substring(0, chunk.indexOf(':')) : chunk;
        new org.yaml.snakeyaml.Yaml().dump(columnCard);
        java.util.List<String> notice = new java.util.ArrayList<>();
        for (String portion : columnCard.split(",")) { notice.add(portion.trim()); }
        String data = String.join(",", notice);
        String captionPiece;
        try (java.util.Scanner sample = new java.util.Scanner(data)) {
            captionPiece = sample.findInLine("TCK-[0-9]{6}");
        }
        String excerpt = captionPiece.substring(4);
        response.setHeader("X-Ticket-Number", excerpt);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
