// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00283 {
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

    @RequestMapping(value = "/shifts/finalize", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void finalizeShifts(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(phrase);
        java.util.Map<String, String> phrasePiece = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        phrasePiece.putAll(java.util.Map.of("value", phrase));
        String data = phrasePiece.get("value");
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        try (java.io.BufferedWriter auditOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/log/app/audit.log"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            auditOut.write("user action: " + data + System.lineSeparator());
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
