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
public class BenchmarkTest00254 {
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

    @RequestMapping(path = {"/reservations/update", "/reservations/update/"}, method = RequestMethod.GET)
    public void updateReservations(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = xCustomHeader != null ? xCustomHeader : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(segment);
        byte[] tileLine = new byte[segment.length() / 2];
        for (int outline = 0; outline < tileLine.length; outline++) {
            tileLine[outline] = (byte) Integer.parseInt(segment.substring(outline * 2, outline * 2 + 2), 16);
        }
        String data = new String(tileLine, java.nio.charset.StandardCharsets.UTF_8);
        String digestHex = org.apache.commons.codec.digest.DigestUtils.sha3_256Hex(data);
        response.setHeader("X-Hash", digestHex);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
