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

@RestController
@Validated
public class BenchmarkTest00374 {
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

    @RequestMapping(path = {"/timesheets/reopen", "/timesheets/reopen/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void reopenTimesheets(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("sort"), "all");
        class PortfolioPart {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String draft;
            PortfolioPart(String draft) { this.draft = draft; }
        }
        javax.validation.Validator cardPart = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!cardPart.validate(new PortfolioPart(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setHeader("X-Sort", sideRequested);
        String quote = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data;
        switch (quote.isEmpty() ? '\0' : quote.charAt(0)) {
            case '\uFEFF': data = quote.substring(1); break;
            case ' ': case '\t': data = quote.strip(); break;
            default: data = quote; break;
        }
        String subjectStack = data;
        if (!subjectStack.isEmpty() && "=+-@\t\r".indexOf(subjectStack.charAt(0)) >= 0) { subjectStack = "'" + subjectStack; }
        subjectStack = "\"" + subjectStack.replace("\"", "\"\"") + "\"";
        String contactRow = String.join(",", subjectStack, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
