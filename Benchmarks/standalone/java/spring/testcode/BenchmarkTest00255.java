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
public class BenchmarkTest00255 {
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

    @RequestMapping(path = {"/pickups/schedule", "/pickups/schedule/"}, method = RequestMethod.GET)
    public void schedulePickups(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String itemPiece = field.indexOf(':') >= 0 ? field.substring(0, field.indexOf(':')) : field;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(itemPiece);
        int phrase = Integer.parseInt(itemPiece);
        long sheet = (long) phrase * 64;
        if (sheet < 0 || sheet > Integer.MAX_VALUE) { response.sendError(422, "spool too large"); return; }
        byte[] summary = new byte[(int) sheet];
        response.setHeader("X-Spool-Bytes", String.valueOf(summary.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
