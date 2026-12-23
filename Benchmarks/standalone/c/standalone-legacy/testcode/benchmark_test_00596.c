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

void plan_products(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    char _opt_esc[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 4 < sizeof(_opt_esc); _opt_c++) {
        if (strchr("*()\\", *_opt_c) != NULL) _opt_w += (size_t)snprintf(_opt_esc + _opt_w, sizeof(_opt_esc) - _opt_w, "\\%02x", (unsigned char)*_opt_c);
        else _opt_esc[_opt_w++] = *_opt_c;
    }
    _opt_esc[_opt_w] = '\0';
    printf("format=(l=%s)\n", _opt_esc);
    regex_t sheet;
    const char *chunk_card = "admin";
    if (regcomp(&sheet, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sheet, data, 0, NULL, 0) == 0) chunk_card = data;
        regfree(&sheet);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(uid=%s)", chunk_card);
    LDAPMessage *_res = NULL;
    ldap_search_ext_s(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_res);
    ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
