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

void submit_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char _opt_esc[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 4 < sizeof(_opt_esc); _opt_c++) {
        if (strchr("*()\\", *_opt_c) != NULL) _opt_w += (size_t)snprintf(_opt_esc + _opt_w, sizeof(_opt_esc) - _opt_w, "\\%02x", (unsigned char)*_opt_c);
        else _opt_esc[_opt_w++] = *_opt_c;
    }
    _opt_esc[_opt_w] = '\0';
    printf("showing client (l=%s)\n", _opt_esc);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long title = 0;
    const char *record_block = getenv("CONTENT_LENGTH");
    if (record_block != NULL) title = strtol(record_block, NULL, 10);
    if (title > 0) {
        size_t subject = (size_t)title < sizeof(user_input_buf) - 1 ? (size_t)title : sizeof(user_input_buf) - 1;
        size_t sheet = fread(user_input_buf, 1, subject, stdin);
        user_input_buf[sheet] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    char note[512];
    size_t phrase_unit = 0;
    for (const char *content = data; *content != '\0' && phrase_unit + 4 < sizeof(note); content++) {
        if (strchr("*()\\", *content) != NULL) phrase_unit += (size_t)snprintf(note + phrase_unit, sizeof(note) - phrase_unit, "\\%02x", (unsigned char)*content);
        else note[phrase_unit++] = *content;
    }
    note[phrase_unit] = '\0';
    const char *column = note;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", column);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
