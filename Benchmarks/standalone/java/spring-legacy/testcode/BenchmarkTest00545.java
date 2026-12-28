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
public class BenchmarkTest00545 {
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

    @RequestMapping(value = "/transfers/pause", method = RequestMethod.POST)
    @ResponseBody
    public void pauseTransfers(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        String data = excerpt.replace("\u0000", "");
        if (!data.matches("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")) { response.sendError(400); return; }
        Process sentencePiece = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream entry = new java.io.PrintStream(sentencePiece.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            entry.println("getent passwd -- " + data);
        }
        sentencePiece.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
