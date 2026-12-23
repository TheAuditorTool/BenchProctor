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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00085 {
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

    @RequestMapping(value = "/deposits/plan", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void planDeposits(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extentSlip = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(extentSlip);
        String data;
        try { data = String.valueOf(Integer.parseInt(extentSlip)); }
        catch (NumberFormatException e) { data = extentSlip; }
        String sideRequested = request.getParameter("format");
        if (sideRequested != null) {
            String detail = sideRequested.matches("^(info|warn|error|debug)$") ? sideRequested : "info";
            response.setHeader("X-Format", detail);
        }
        record ScrollStrip(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") String field) {}
        jakarta.validation.Validator passage = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!passage.validate(new ScrollStrip(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        try (java.io.BufferedWriter auditOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/log/app/audit.log"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            auditOut.write("user action: " + data + System.lineSeparator());
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
