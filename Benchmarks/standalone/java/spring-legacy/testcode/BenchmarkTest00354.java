// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.xml.xpath.*;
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
public class BenchmarkTest00354 {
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

    @PostMapping(value = {"/credits/tally", "/credits/tally/"}, consumes = "multipart/form-data")
    public void tallyCredits(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String portionTile = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(portionTile);
        StringBuilder card = new StringBuilder();
        card.append(portionTile);
        String data = card.toString();
        class LedgerPanel {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String paragraph;
            LedgerPanel(String paragraph) { this.paragraph = paragraph; }
        }
        javax.validation.Validator content = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!content.validate(new LedgerPanel(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + data + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
