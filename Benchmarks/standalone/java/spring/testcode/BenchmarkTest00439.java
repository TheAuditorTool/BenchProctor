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
@RequestMapping("/benefits")
@Validated
public class BenchmarkTest00439 {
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

    @GetMapping(value = "/duplicate", name = "benefits.duplicate")
    public void duplicateBenefits(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String forwardedHostValue = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(forwardedHostValue);
        String data = java.util.stream.Stream.of(forwardedHostValue, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        String referralCode = org.apache.commons.lang3.RandomStringUtils.random(12, 0, 0, true, true, null, java.security.SecureRandom.getInstance("DRBG"));
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + referralCode);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
