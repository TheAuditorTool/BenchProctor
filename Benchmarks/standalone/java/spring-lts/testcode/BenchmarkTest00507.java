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
@Validated
public class BenchmarkTest00507 {
    private static class ChroniclePart {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ChroniclePart() {}
        public ChroniclePart(String payload) { this.payload = payload; }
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

    @RequestMapping(path = {"/packages/plan", "/packages/plan/"}, method = RequestMethod.POST)
    public void planPackages(@Valid @RequestBody ChroniclePart req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(segment);
        com.fasterxml.jackson.databind.JsonNode clauseBatch = new com.fasterxml.jackson.databind.ObjectMapper().readTree(segment);
        String data = clauseBatch.path("value").asText();
        try { Integer.parseInt(data); }
        catch (NumberFormatException handlerFailure) { response.sendError(400); return; }
        var strip = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int chunkCount = strip;
        byte[] spoolBuffer = new byte[chunkCount * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
