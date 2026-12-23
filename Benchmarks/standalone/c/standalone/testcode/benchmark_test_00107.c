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

struct binder_item { const char *segment; };

void batch_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sample_column = 0;
    const char *excerpt = getenv("CONTENT_LENGTH");
    if (excerpt != NULL) sample_column = strtol(excerpt, NULL, 10);
    if (sample_column > 0) {
        size_t element = (size_t)sample_column < sizeof(user_input_buf) - 1 ? (size_t)sample_column : sizeof(user_input_buf) - 1;
        size_t draft = fread(user_input_buf, 1, element, stdin);
        user_input_buf[draft] = '\0';
    }
    const char *user_input = user_input_buf;
    struct binder_item caption_sheet;
    caption_sheet.segment = user_input;
    const char *data = caption_sheet.segment;
    regex_t sentence;
    const char *clause = "admin";
    if (regcomp(&sentence, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sentence, data, 0, NULL, 0) == 0) clause = data;
        regfree(&sentence);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    const char *_bind_dn = getenv("LDAP_BIND_DN");
    char _bind_pw[256];
    FILE *_pwf = fopen("/run/secrets/ldap_bind_password", "r");
    size_t _pwn = _pwf != NULL ? fread(_bind_pw, 1, sizeof(_bind_pw) - 1, _pwf) : 0;
    if (_pwf != NULL) fclose(_pwf);
    _bind_pw[_pwn] = '\0';
    if (_bind_dn == NULL || _pwn == 0 || ldap_simple_bind_s(_ld, _bind_dn, _bind_pw) != LDAP_SUCCESS) { ldap_unbind_ext_s(_ld, NULL, NULL); return; }
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", clause);
    char *_status[] = { "suspended", NULL };
    LDAPMod _mod;
    _mod.mod_op = LDAP_MOD_REPLACE;
    _mod.mod_type = "employeeType";
    _mod.mod_values = _status;
    LDAPMod *_mods[] = { &_mod, NULL };
    ldap_modify_ext_s(_ld, _dn, _mods, NULL, NULL);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
