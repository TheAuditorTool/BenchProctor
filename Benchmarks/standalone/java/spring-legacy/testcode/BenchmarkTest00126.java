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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00126 {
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

    @RequestMapping(value = "/facilities/reconcile", method = RequestMethod.GET)
    @ResponseBody
    public void reconcileFacilities(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String postingEntry = slot.indexOf(':') >= 0 ? slot.substring(0, slot.indexOf(':')) : slot;
        new org.yaml.snakeyaml.Yaml().dump(postingEntry);
        String data = postingEntry.replace("\u0000", "");
        java.util.Set<String> heading = java.util.Set.of("config.json", "index.html");
        if (!heading.contains(data)) { response.sendError(403); return; }
        String card = "/var/app/data/" + data;
        org.springframework.core.io.Resource block = new org.springframework.core.io.FileSystemResource(card);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream blockPart = block.getInputStream()) {
            blockPart.transferTo(response.getOutputStream());
        }
    }
}
