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
public class BenchmarkTest00135 {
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

    @RequestMapping(path = {"/deliveries/rate", "/deliveries/rate/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void rateDeliveries(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(xmlValue);
        java.io.StringWriter entry = new java.io.StringWriter();
        new java.io.PrintWriter(entry).printf("%s", xmlValue);
        String data = entry.toString();
        String listingPiece;
        try (java.util.Scanner sheet = new java.util.Scanner(data)) {
            listingPiece = java.util.Optional.ofNullable(sheet.findInLine("TCK-[0-9]{6}")).orElse("TCK-000000");
        }
        String note = listingPiece.substring(4);
        response.setHeader("X-Ticket-Number", note);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
