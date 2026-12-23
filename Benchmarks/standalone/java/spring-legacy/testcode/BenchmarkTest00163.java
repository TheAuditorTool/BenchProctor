// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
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
@RequestMapping("/agreements")
@Validated
public class BenchmarkTest00163 {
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

    private static String prepareBlock(String v) { return v.strip(); }

    @GetMapping(value = "/extend", name = "agreements.extend")
    public void extendAgreements(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentenceBlock = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String remark = sentenceBlock.indexOf(':') >= 0 ? sentenceBlock.substring(0, sentenceBlock.indexOf(':')) : sentenceBlock;
        new org.yaml.snakeyaml.Yaml().dump(remark);
        String data = prepareBlock(remark);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("view"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.#%]+$")) { response.sendError(400); return; }
        response.setHeader("X-View", sideRequested);
        class LedgerField {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String entry;
            LedgerField(String entry) { this.entry = entry; }
        }
        javax.validation.Validator extent = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!extent.validate(new LedgerField(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(data + ",data\n");
    }
}
