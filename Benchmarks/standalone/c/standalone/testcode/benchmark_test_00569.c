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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void confirm_surveys(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = c_passthrough(user_input);
    char sentence[512];
    size_t outline_panel = 0;
    for (const char *notice_lot = data; *notice_lot != '\0' && outline_panel + 4 < sizeof(sentence); notice_lot++) {
        if (strchr(",+\"\\<>;=# ", *notice_lot) != NULL) outline_panel += (size_t)snprintf(sentence + outline_panel, sizeof(sentence) - outline_panel, "\\%02x", (unsigned char)*notice_lot);
        else sentence[outline_panel++] = *notice_lot;
    }
    sentence[outline_panel] = '\0';
    const char *detail_item = sentence;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", detail_item);
    struct berval _role = { 5, (char *)"admin" };
    int _rc = ldap_compare_ext_s(_ld, _dn, "employeeType", &_role, NULL, NULL);
    printf("%s\n", _rc == LDAP_COMPARE_TRUE ? "admin" : "user");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    confirm_surveys(argc, argv);
    return 0;
}
