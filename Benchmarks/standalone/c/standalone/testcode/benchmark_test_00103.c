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

void rank_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client: %s\n", _opt_kept);
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t fragment;
    regmatch_t extent_batch[2];
    if (regcomp(&fragment, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&fragment, user_input, 2, extent_batch, 0) == 0 && extent_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(extent_batch[1].rm_eo - extent_batch[1].rm_so), user_input + extent_batch[1].rm_so);
        regfree(&fragment);
    }
    char note_sheet[512];
    size_t posting_stack = 0;
    for (const char *paragraph_field = data; *paragraph_field != '\0' && posting_stack + 4 < sizeof(note_sheet); paragraph_field++) {
        if (strchr(",+\"\\<>;=# ", *paragraph_field) != NULL) posting_stack += (size_t)snprintf(note_sheet + posting_stack, sizeof(note_sheet) - posting_stack, "\\%02x", (unsigned char)*paragraph_field);
        else note_sheet[posting_stack++] = *paragraph_field;
    }
    note_sheet[posting_stack] = '\0';
    const char *paragraph_line = note_sheet;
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
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", paragraph_line);
    char *_status[] = { "suspended", NULL };
    LDAPMod _mod;
    _mod.mod_op = LDAP_MOD_REPLACE;
    _mod.mod_type = "employeeType";
    _mod.mod_values = _status;
    LDAPMod *_mods[] = { &_mod, NULL };
    ldap_modify_ext_s(_ld, _dn, _mods, NULL, NULL);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    rank_shifts(argc, argv);
    return 0;
}
