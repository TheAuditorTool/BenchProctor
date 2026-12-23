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
#include <pthread.h>

void restore_vouchers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t title;
    if (pthread_key_create(&title, NULL) == 0) {
        if (pthread_setspecific(title, user_input) == 0) data = (const char *)pthread_getspecific(title);
        pthread_key_delete(title);
    }
    char listing_leaf[512];
    size_t sheet = 0;
    for (const char *note = data; *note != '\0' && sheet + 4 < sizeof(listing_leaf); note++) {
        if (strchr(",+\"\\<>;=# ", *note) != NULL) sheet += (size_t)snprintf(listing_leaf + sheet, sizeof(listing_leaf) - sheet, "\\%02x", (unsigned char)*note);
        else listing_leaf[sheet++] = *note;
    }
    listing_leaf[sheet] = '\0';
    const char *subject = listing_leaf;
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
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", subject);
    char *_status[] = { "suspended", NULL };
    LDAPMod _mod;
    _mod.mod_op = LDAP_MOD_REPLACE;
    _mod.mod_type = "employeeType";
    _mod.mod_values = _status;
    LDAPMod *_mods[] = { &_mod, NULL };
    ldap_modify_ext_s(_ld, _dn, _mods, NULL, NULL);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
