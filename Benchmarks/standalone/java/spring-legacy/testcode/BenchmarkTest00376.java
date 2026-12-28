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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00376 {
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

    @RequestMapping(value = "/grants/prioritize", method = RequestMethod.GET)
    @ResponseBody
    public void prioritizeGrants(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String entry = sessionToken != null ? sessionToken : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(entry);
        double snapshotUnit;
        try { snapshotUnit = Double.parseDouble(entry); }
        catch (NumberFormatException renderProblem) { response.sendError(400); return; }
        String sentence = String.valueOf(snapshotUnit);
        org.springframework.web.servlet.FlashMap pieceEntry = org.springframework.web.servlet.support.RequestContextUtils.getOutputFlashMap(request);
        pieceEntry.put("lastNote", sentence);
        org.springframework.web.servlet.support.RequestContextUtils.saveOutputFlashMap("/account", request, response);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
