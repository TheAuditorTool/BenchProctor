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
public class BenchmarkTest00062 {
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

    @PostMapping(value = {"/guests/reopen", "/guests/reopen/"}, consumes = "multipart/form-data")
    public void reopenGuests(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(detail);
        java.util.regex.Matcher slotStrip = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(detail);
        String data = slotStrip.matches() ? slotStrip.group(1) : "";
        com.fasterxml.jackson.databind.JsonNode memo = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode posting = java.util.Optional.ofNullable(memo.get("coupon")).orElse(com.fasterxml.jackson.databind.node.TextNode.valueOf(""));
        String tile = posting.asText();
        response.setHeader("X-Coupon", tile);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
