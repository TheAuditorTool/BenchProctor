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
public class BenchmarkTest00512 {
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

    @RequestMapping(value = "/teams/assign", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void assignTeams(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data = cell.substring(0, Math.min(cell.length(), 1048576));
        java.util.List<String> draftExtent = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(draftExtent);
        String note = String.join("", draftExtent.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + note);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
