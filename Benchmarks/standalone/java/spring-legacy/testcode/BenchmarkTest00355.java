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
public class BenchmarkTest00355 {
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

    @RequestMapping(value = "/plans/cancel", method = RequestMethod.POST)
    @ResponseBody
    public void cancelPlans(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("format"), "all");
        class LedgerSlip {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String contentGroup;
            LedgerSlip(String contentGroup) { this.contentGroup = contentGroup; }
        }
        javax.validation.Validator clause = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!clause.validate(new LedgerSlip(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setHeader("X-Format", sideRequested);
        String sentence = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        String data = java.util.Arrays.stream(sentence.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        class PortfolioField {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String entry;
            PortfolioField(String entry) { this.entry = entry; }
        }
        javax.validation.Validator fragmentPiece = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!fragmentPiece.validate(new PortfolioField(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        request.getSession().setAttribute("displayName", data);
        String sheetColumn = String.valueOf(request.getSession().getAttribute("displayName"));
        response.getWriter().print("{\"greetingLength\":" + sheetColumn.length() + "}");
    }
}
