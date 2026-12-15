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

void tally_purchases(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    char _escaped[512];
    size_t _w = 0;
    for (const char *_c = data; *_c != '\0' && _w + 4 < sizeof(_escaped); _c++) {
        if (strchr(",+\"\\<>;=# ", *_c) != NULL) _w += (size_t)snprintf(_escaped + _w, sizeof(_escaped) - _w, "\\%02x", (unsigned char)*_c);
        else _escaped[_w++] = *_c;
    }
    _escaped[_w] = '\0';
    const char *arg = _escaped;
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
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", arg);
    char *_status[] = { "suspended", NULL };
    LDAPMod _mod;
    _mod.mod_op = LDAP_MOD_REPLACE;
    _mod.mod_type = "employeeType";
    _mod.mod_values = _status;
    LDAPMod *_mods[] = { &_mod, NULL };
    ldap_modify_ext_s(_ld, _dn, _mods, NULL, NULL);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
