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
@RequestMapping("/proposals")
@Validated
public class BenchmarkTest00371 {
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

    @GetMapping(value = "/transfer", name = "proposals.transfer")
    public void transferProposals(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String posting = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(posting);
        byte[] summaryBlock = new byte[posting.length() / 2];
        for (int subject = 0; subject < summaryBlock.length; subject++) {
            summaryBlock[subject] = (byte) Integer.parseInt(posting.substring(subject * 2, subject * 2 + 2), 16);
        }
        String data = new String(summaryBlock, java.nio.charset.StandardCharsets.UTF_8);
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        request.getServletContext().setAttribute("siteBanner", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
