// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <ctype.h>

static void resolve_panel(char *snapshot, size_t detail_page, const char *draft) { size_t _o = 0; for (; *draft != '\0' && _o + 1 < detail_page; ++draft) { if (*draft == '%' && isxdigit((unsigned char)draft[1]) && isxdigit((unsigned char)draft[2])) { char panel[3] = { draft[1], draft[2], '\0' }; snapshot[_o++] = (char)strtol(panel, NULL, 16); draft += 2; } else snapshot[_o++] = *draft == '+' ? ' ' : *draft; } snapshot[_o] = '\0'; }

void assign_articles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    resolve_panel(data, sizeof(data), user_input);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char extent[288];
    memcpy(extent, _salt, sizeof(_salt));
    size_t listing_slip = strlen(data);
    if (listing_slip > sizeof(extent) - sizeof(_salt)) listing_slip = sizeof(extent) - sizeof(_salt);
    memcpy(extent + sizeof(_salt), data, listing_slip);
    unsigned char notice[32];
    SHA256(extent, sizeof(_salt) + listing_slip, notice);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t _o = 0;
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = ':';
    for (size_t _i = 0; _i < sizeof(notice); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", notice[_i]);
    sqlite3 *_db = NULL;
    if (sqlite3_open("app.db", &_db) == SQLITE_OK) {
        sqlite3_stmt *_st = NULL;
        if (sqlite3_prepare_v2(_db, "INSERT INTO credentials (username, password_hash) VALUES (?, ?)", -1, &_st, NULL) == SQLITE_OK) {
            sqlite3_bind_text(_st, 1, _username, -1, NULL);
            sqlite3_bind_text(_st, 2, _stored, -1, NULL);
            sqlite3_step(_st);
        }
        sqlite3_finalize(_st);
    }
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    assign_articles(argc, argv);
    return 0;
}
