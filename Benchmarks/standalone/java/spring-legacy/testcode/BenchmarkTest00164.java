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
public class BenchmarkTest00164 {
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

    @RequestMapping(value = "/reservations/summarize", method = RequestMethod.POST)
    @ResponseBody
    public void summarizeReservations(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(memo);
        java.util.Map.Entry<String, Boolean> fragmentPiece = memo.startsWith("\uFEFF") ? java.util.Map.entry(memo.substring(1), true) : java.util.Map.entry(memo, false);
        String data = fragmentPiece.getValue() ? fragmentPiece.getKey().strip() : fragmentPiece.getKey();
        int chunkCount = Integer.parseInt(data);
        long extent = (long) chunkCount * 64;
        if (extent < 0 || extent > Integer.MAX_VALUE) { response.sendError(422, "spool too large"); return; }
        byte[] spoolBuffer = new byte[(int) extent];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
