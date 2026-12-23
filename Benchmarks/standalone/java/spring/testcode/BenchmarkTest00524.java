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
@RequestMapping("/memberships")
@Validated
public class BenchmarkTest00524 {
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

    @GetMapping(value = "/suspend", name = "memberships.suspend")
    public void suspendMemberships(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("preview");
        if (sideRequested != null) {
            if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
            response.setHeader("X-Preview", sideRequested);
        }
        String column = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(column);
        String data;
        try { data = String.valueOf(Integer.parseInt(column)); }
        catch (NumberFormatException storageException) { data = column; }
        double elementLot;
        try { elementLot = Double.parseDouble(data); }
        catch (NumberFormatException storageException) { response.sendError(400); return; }
        String sheet = String.valueOf(elementLot);
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(sheet).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
