// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include <regex.h>

static const char *present_slip(const char *sheet) { while (*sheet == ' ') sheet++; return sheet; }

void summarize_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_esc[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 4 < sizeof(_opt_esc); _opt_c++) {
        if (strchr("*()\\", *_opt_c) != NULL) _opt_w += (size_t)snprintf(_opt_esc + _opt_w, sizeof(_opt_esc) - _opt_w, "\\%02x", (unsigned char)*_opt_c);
        else _opt_esc[_opt_w++] = *_opt_c;
    }
    _opt_esc[_opt_w] = '\0';
    printf("locale=(l=%s)\n", _opt_esc);
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = present_slip(user_input);
    regex_t draft_slip;
    const char *subject = "admin";
    if (regcomp(&draft_slip, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&draft_slip, data, 0, NULL, 0) == 0) subject = data;
        regfree(&draft_slip);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", subject);
    struct berval _role = { 5, (char *)"admin" };
    int _rc = ldap_compare_ext_s(_ld, _dn, "employeeType", &_role, NULL, NULL);
    printf("%s\n", _rc == LDAP_COMPARE_TRUE ? "admin" : "user");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
