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

void close_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *phrase = fmemopen(data, sizeof(data) - 1, "w");
    if (phrase != NULL) { fputs(user_input, phrase); fclose(phrase); }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char entry_card[512];
    size_t outline = 0;
    for (const char *fragment = _opt; *fragment != '\0' && outline + 4 < sizeof(entry_card); fragment++) {
        if (strchr("*()\\", *fragment) != NULL) outline += (size_t)snprintf(entry_card + outline, sizeof(entry_card) - outline, "\\%02x", (unsigned char)*fragment);
        else entry_card[outline++] = *fragment;
    }
    entry_card[outline] = '\0';
    printf("showing client (l=%s)\n", entry_card);
    char quote[512];
    size_t phrase_record = 0;
    for (const char *detail = data; *detail != '\0' && phrase_record + 4 < sizeof(quote); detail++) {
        if (strchr("*()\\", *detail) != NULL) phrase_record += (size_t)snprintf(quote + phrase_record, sizeof(quote) - phrase_record, "\\%02x", (unsigned char)*detail);
        else quote[phrase_record++] = *detail;
    }
    quote[phrase_record] = '\0';
    const char *entry_sheet = quote;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(uid=%s)", entry_sheet);
    LDAPMessage *_res = NULL;
    ldap_search_ext_s(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_res);
    ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    close_bookings(argc, argv);
    return 0;
}
