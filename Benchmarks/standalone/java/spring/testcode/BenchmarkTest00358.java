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
public class BenchmarkTest00358 {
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

    @RequestMapping(path = {"/estimates/confirm", "/estimates/confirm/"}, method = RequestMethod.GET)
    public void confirmEstimates(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        byte[] captionPiece = new byte[block.length() / 2];
        for (int memo = 0; memo < captionPiece.length; memo++) {
            captionPiece[memo] = (byte) Integer.parseInt(block.substring(memo * 2, memo * 2 + 2), 16);
        }
        String data = new String(captionPiece, java.nio.charset.StandardCharsets.UTF_8);
        double noticeCard;
        try { noticeCard = Double.parseDouble(data); }
        catch (NumberFormatException sessionException) { response.sendError(400); return; }
        String columnGroup = String.valueOf(noticeCard);
        System.setProperty("app.support.contact", columnGroup);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
