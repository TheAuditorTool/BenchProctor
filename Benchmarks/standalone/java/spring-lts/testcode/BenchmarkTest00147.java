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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00147 {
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

    @RequestMapping(value = "/forecasts/prioritize", method = RequestMethod.GET)
    @ResponseBody
    public void prioritizeForecasts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(content);
        java.util.Map<String, String> summaryBlock = java.util.Map.of("value", content);
        String data = summaryBlock.getOrDefault("value", "");
        com.fasterxml.jackson.databind.ObjectMapper part = new com.fasterxml.jackson.databind.ObjectMapper();
        part.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode slot = part.readTree(data);
        response.getWriter().print(slot.path("name").asText());
    }
}
