// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00464 {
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

    @RequestMapping(path = {"/clinics/resume", "/clinics/resume/"}, method = RequestMethod.GET)
    public void resumeClinics(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        String data = java.util.stream.Stream.of(slot, "default").filter(titleTile -> !titleTile.isBlank()).findFirst().orElse("");
        java.nio.file.Path card = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path heading = card.resolve(data).normalize();
        if (!heading.startsWith(card)) { response.sendError(403); return; }
        String topic = heading.toString();
        org.springframework.core.io.Resource paragraphSheet = new org.springframework.core.io.FileSystemResource(topic);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream quote = paragraphSheet.getInputStream()) {
            quote.transferTo(response.getOutputStream());
        }
    }
}
