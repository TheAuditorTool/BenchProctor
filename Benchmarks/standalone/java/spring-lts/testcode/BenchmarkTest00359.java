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
public class BenchmarkTest00359 {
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

    @RequestMapping(path = {"/appointments/activate", "/appointments/activate/"}, method = RequestMethod.GET)
    public void activateAppointments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String sampleColumn = part.indexOf(':') >= 0 ? part.substring(0, part.indexOf(':')) : part;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sampleColumn);
        String data = String.join(" ", sampleColumn.split("[ \\t]+"));
        org.yaml.snakeyaml.Yaml section = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int slot = 0;
        for (Object content : section.loadAll(data)) { if (content != null) slot++; }
        response.setHeader("X-Documents", String.valueOf(slot));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
