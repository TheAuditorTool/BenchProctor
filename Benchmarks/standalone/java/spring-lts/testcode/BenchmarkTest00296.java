// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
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
public class BenchmarkTest00296 {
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

    @RequestMapping(path = {"/accounts/reopen", "/accounts/reopen/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void reopenAccounts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(caption);
        java.util.List<String> titleCard = new java.util.ArrayList<>();
        for (String listing : caption.split(",")) { titleCard.add(listing.trim()); }
        String data = String.join(",", titleCard);
        java.nio.file.Path sentence = java.nio.file.Paths.get(data).getParent();
        int section = sentence.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(section));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
