// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00258 {
    private static class LedgerEntry {
        @javax.validation.constraints.NotNull
        public String payload;
        public LedgerEntry() {}
        public LedgerEntry(String payload) { this.payload = payload; }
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

    @PostMapping({"/patients/assign", "/patients/assign/"})
    public void assignPatients(@Valid @RequestBody LedgerEntry req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(extent);
        String data = extent;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String sideRequested = request.getParameter("tab");
        if (sideRequested != null) {
            class BookletTile {
                @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String sideValue;
                BookletTile(String sideValue) { this.sideValue = sideValue; }
            }
            javax.validation.Validator phraseSlip = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!phraseSlip.validate(new BookletTile(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
            response.setHeader("X-Tab", sideRequested);
        }
        String paragraph = data;
        if (!paragraph.isEmpty() && "=+-@\t\r".indexOf(paragraph.charAt(0)) >= 0) { paragraph = "'" + paragraph; }
        paragraph = "\"" + paragraph.replace("\"", "\"\"") + "\"";
        try (java.io.BufferedWriter exportOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            exportOut.write(paragraph + ",active" + System.lineSeparator());
        }
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
