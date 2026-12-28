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

void estimate_credits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t sentence;
    regmatch_t tile_part[2];
    if (regcomp(&sentence, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&sentence, user_input, 2, tile_part, 0) == 0 && tile_part[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(tile_part[1].rm_eo - tile_part[1].rm_so), user_input + tile_part[1].rm_so);
        regfree(&sentence);
    }
    regex_t fragment;
    const char *memo_field = "admin";
    if (regcomp(&fragment, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&fragment, data, 0, NULL, 0) == 0) memo_field = data;
        regfree(&fragment);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(uid=%s)", memo_field);
    LDAPMessage *_res = NULL;
    ldap_search_ext_s(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_res);
    ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    estimate_credits(argc, argv);
    return 0;
}
