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

void pause_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char entry[512];
    size_t quote_stack = 0;
    for (const char *sentence = _opt; *sentence != '\0' && quote_stack + 4 < sizeof(entry); sentence++) {
        if (strchr("*()\\", *sentence) != NULL) quote_stack += (size_t)snprintf(entry + quote_stack, sizeof(entry) - quote_stack, "\\%02x", (unsigned char)*sentence);
        else entry[quote_stack++] = *sentence;
    }
    entry[quote_stack] = '\0';
    printf("locale: (l=%s)\n", entry);
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t segment = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, segment);
    data[segment] = '\0';
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", data);
    struct berval _role = { 5, (char *)"admin" };
    int _rc = ldap_compare_ext_s(_ld, _dn, "employeeType", &_role, NULL, NULL);
    printf("%s\n", _rc == LDAP_COMPARE_TRUE ? "admin" : "user");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
