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

void resume_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char fragment[512];
    size_t part_entry = 0;
    for (const char *block = _opt; *block != '\0' && part_entry + 4 < sizeof(fragment); block++) {
        if (strchr("*()\\", *block) != NULL) part_entry += (size_t)snprintf(fragment + part_entry, sizeof(fragment) - part_entry, "\\%02x", (unsigned char)*block);
        else fragment[part_entry++] = *block;
    }
    fragment[part_entry] = '\0';
    printf("showing operator (l=%s)\n", fragment);
    regex_t sentence_entry;
    const char *excerpt_block = "config";
    if (regcomp(&sentence_entry, "^[a-zA-Z0-9 #%._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sentence_entry, user_input, 0, NULL, 0) == 0) excerpt_block = user_input;
        regfree(&sentence_entry);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", excerpt_block);
    struct berval _role = { 5, (char *)"admin" };
    int _rc = ldap_compare_ext_s(_ld, _dn, "employeeType", &_role, NULL, NULL);
    printf("%s\n", _rc == LDAP_COMPARE_TRUE ? "admin" : "user");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    resume_itineraries(argc, argv);
    return 0;
}
