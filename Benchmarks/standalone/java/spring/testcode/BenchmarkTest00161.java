// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00161 {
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

    @RequestMapping(path = {"/lessons/prioritize", "/lessons/prioritize/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void prioritizeLessons(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = phrase;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        java.util.Map<String, String> columnGroup = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String tile = columnGroup.get(data);
        if (tile == null) { response.sendError(400, "unknown destination"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", tile);
    }
}
