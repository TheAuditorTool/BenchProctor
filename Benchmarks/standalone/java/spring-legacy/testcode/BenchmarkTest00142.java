// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
@Validated
public class BenchmarkTest00142 {
    private static class BookletRow {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletRow() {}
        public BookletRow(String payload) { this.payload = payload; }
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

    @RequestMapping(path = {"/budgets/update", "/budgets/update/"}, method = RequestMethod.POST)
    public void updateBudgets(@Valid @RequestBody BookletRow req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Region"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.#%]+$")) { response.sendError(400); return; }
        response.setHeader("X-Region", sideRequested);
        String piece = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(piece);
        class BookletBlock {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String value;
            BookletBlock(String value) { this.value = value; }
        }
        javax.validation.Validator noticeStrip = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!noticeStrip.validate(new BookletBlock(piece)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(piece + ",data\n");
    }
}
