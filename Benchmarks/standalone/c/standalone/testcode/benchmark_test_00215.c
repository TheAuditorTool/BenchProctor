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

static const char *deliver_field(const char *element) { while (*element == ' ') element++; return element; }

void duplicate_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *part_entry = fopen("/tmp/data", "r");
    if (part_entry != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), part_entry) == NULL) user_input_buf[0] = '\0';
        fclose(part_entry);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = deliver_field(user_input);
    char segment[512];
    size_t entry = 0;
    for (const char *draft = data; *draft != '\0' && entry + 4 < sizeof(segment); draft++) {
        if (strchr("*()\\", *draft) != NULL) entry += (size_t)snprintf(segment + entry, sizeof(segment) - entry, "\\%02x", (unsigned char)*draft);
        else segment[entry++] = *draft;
    }
    segment[entry] = '\0';
    const char *phrase_strip = segment;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", phrase_strip);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
