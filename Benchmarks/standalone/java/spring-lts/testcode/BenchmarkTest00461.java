// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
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
public class BenchmarkTest00461 {
    private static class AlbumUnit {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public AlbumUnit() {}
        public AlbumUnit(String payload) { this.payload = payload; }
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

    @PostMapping({"/lessons/rank", "/lessons/rank/"})
    public void rankLessons(@Valid @RequestBody AlbumUnit req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("density"), "1");
        double heading;
        try { heading = Double.parseDouble(sideRequested); }
        catch (NumberFormatException loadError) { response.sendError(400); return; }
        String clauseCard = String.valueOf(heading);
        response.setHeader("X-Density", clauseCard);
        String memo = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        String data = String.format("%.65536s", memo);
        record AlbumStrip(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") String value) {}
        jakarta.validation.Validator portionRecord = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!portionRecord.validate(new AlbumStrip(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        javax.xml.xpath.XPathExpression roleQuery = xpath.compile("/users/user[@name='" + data + "']/@role");
        String userRole = roleQuery.evaluate(new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Role", userRole);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
