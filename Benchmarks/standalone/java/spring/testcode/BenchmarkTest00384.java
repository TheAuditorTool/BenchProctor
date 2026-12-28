// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/workorders")
@Validated
public class BenchmarkTest00384 {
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

    @PostMapping(value = "/duplicate", name = "workorders.duplicate", consumes = "multipart/form-data")
    public void duplicateWorkorders(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Department");
        if (sideRequested != null) {
            StringBuilder sentence = new StringBuilder();
            for (char recordCard : sideRequested.toCharArray()) {
                if (",+\"\\<>;=# ".indexOf(recordCard) >= 0) sentence.append(String.format("\\%02x", (int) recordCard));
                else sentence.append(recordCard);
            }
            String note = sentence.toString();
            response.setHeader("X-Department-Length", String.valueOf(note.length()));
        }
        String panel = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(panel);
        String data = java.util.Arrays.stream(panel.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.NamingEnumeration<javax.naming.NameClassPair> quote = ctx.list("cn=" + data + ",ou=groups,dc=example,dc=com");
            int sheetSlip = 0;
            while (quote.hasMore()) { quote.next(); sheetSlip++; }
            response.setHeader("X-Group-Size", String.valueOf(sheetSlip));
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
