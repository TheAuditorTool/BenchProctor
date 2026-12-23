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

void plan_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "admin";
    if (regcomp(&_opt_re, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing sort order %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    regex_t segment;
    const char *column_slip = "admin";
    if (regcomp(&segment, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&segment, data, 0, NULL, 0) == 0) column_slip = data;
        regfree(&segment);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(uid=%s)", column_slip);
    LDAPMessage *_res = NULL;
    ldap_search_ext_s(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_res);
    ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
