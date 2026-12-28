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

@RestController
@Validated
public class BenchmarkTest00078 {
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

    @RequestMapping(path = {"/transfers/show", "/transfers/show/"}, method = RequestMethod.GET)
    public void showTransfers(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String noticeField = clause.indexOf(':') >= 0 ? clause.substring(0, clause.indexOf(':')) : clause;
        new org.yaml.snakeyaml.Yaml().dump(noticeField);
        java.io.StringWriter posting = new java.io.StringWriter();
        new java.io.PrintWriter(posting).printf("%s", noticeField);
        String data = posting.toString();
        java.util.List<String> snapshot = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(snapshot);
        String fragment = String.join("", snapshot.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + fragment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
