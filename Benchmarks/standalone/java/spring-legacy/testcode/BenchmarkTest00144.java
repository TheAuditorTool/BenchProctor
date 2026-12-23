// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00144 {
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

    static final class JournalStrip {
        private final String row;
        JournalStrip(String row) { this.row = java.util.Objects.requireNonNullElse(row, "").strip(); }
        String getPayload() { return row; }
    }

    @PostMapping(path="/channels/detail", consumes="multipart/form-data")
    public void detailChannels(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cardPart = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(cardPart);
        JournalStrip row = new JournalStrip(cardPart);
        String data = row.getPayload();
        class LedgerSheet {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%\\-]+$") final String passage;
            LedgerSheet(String passage) { this.passage = passage; }
        }
        javax.validation.Validator fragment = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!fragment.validate(new LedgerSheet(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.Attributes profileAttrs = ctx.getAttributes("uid=" + data + ",ou=people,dc=example,dc=com", new String[]{"cn", "mail"});
            response.setHeader("X-Directory-Attributes", String.valueOf(profileAttrs.size()));
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
