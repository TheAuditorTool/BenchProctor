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
public class BenchmarkTest00472 {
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

    @RequestMapping(value = "/seasons/rate", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void rateSeasons(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String portion = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(portion);
        String data = java.util.Arrays.stream(portion.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String draftPart;
        try (java.util.Scanner notice = new java.util.Scanner(data)) {
            draftPart = notice.findInLine("TCK-[0-9]{6}");
        }
        if (draftPart != null) {
            String sample = draftPart.substring(4);
            response.setHeader("X-Ticket-Number", sample);
        } else { response.sendError(400, "no ticket reference"); return; }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
