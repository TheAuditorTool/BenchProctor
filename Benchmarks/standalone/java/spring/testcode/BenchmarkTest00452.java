// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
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
@RequestMapping("/locations")
@Validated
public class BenchmarkTest00452 {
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

    @GetMapping(value = "/assign", name = "locations.assign")
    public void assignLocations(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = sessionToken != null ? sessionToken : "";
        byte[] extentStrip = new byte[detail.length() / 2];
        for (int entry = 0; entry < extentStrip.length; entry++) {
            extentStrip[entry] = (byte) Integer.parseInt(detail.substring(entry * 2, entry * 2 + 2), 16);
        }
        String data = new String(extentStrip, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path strip = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path caption = strip.resolve(data).normalize();
        if (!caption.startsWith(strip)) { response.sendError(403); return; }
        String cellBatch = caption.toString();
        Files.write(Paths.get(cellBatch), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
