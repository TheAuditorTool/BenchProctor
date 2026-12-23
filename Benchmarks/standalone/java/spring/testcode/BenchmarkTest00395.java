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
@Validated
public class BenchmarkTest00395 {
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

    @RequestMapping(path = {"/parcels/extend", "/parcels/extend/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void extendParcels(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Theme");
        if (sideRequested != null) {
            String clause = sideRequested.matches("^(admin|user|guest|service)$") ? sideRequested : "admin";
            response.setHeader("X-Theme", clause);
        }
        String quoteField = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(quoteField);
        StringBuilder item = new StringBuilder();
        for (char subject : quoteField.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(subject) >= 0) item.append(String.format("\\%02x", (int) subject));
            else item.append(subject);
        }
        String listing = item.toString();
        String elementLot = System.getenv("LDAP_BIND_DN");
        java.nio.file.Path caption = java.nio.file.Paths.get("/run/secrets/ldap_bind_password");
        String excerpt = java.nio.file.Files.isReadable(caption) ? java.nio.file.Files.readString(caption, java.nio.charset.StandardCharsets.UTF_8).strip() : "";
        if (elementLot == null || elementLot.isEmpty() || excerpt.isEmpty()) { response.sendError(503); return; }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        env.put(javax.naming.Context.SECURITY_AUTHENTICATION, "simple");
        env.put(javax.naming.Context.SECURITY_PRINCIPAL, elementLot);
        env.put(javax.naming.Context.SECURITY_CREDENTIALS, excerpt);
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.ModificationItem[] memo = { new javax.naming.directory.ModificationItem(javax.naming.directory.DirContext.REPLACE_ATTRIBUTE, new javax.naming.directory.BasicAttribute("description", "reviewed")) };
            ctx.modifyAttributes("uid=" + listing + ",ou=people,dc=example,dc=com", memo);
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
