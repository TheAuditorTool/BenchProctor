// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <ctype.h>

static void settle_stack(char *panel, size_t memo_leaf, const char *item_sheet) { size_t _o = 0; for (; *item_sheet != '\0' && _o + 1 < memo_leaf; ++item_sheet) { if (*item_sheet == '%' && isxdigit((unsigned char)item_sheet[1]) && isxdigit((unsigned char)item_sheet[2])) { char column_line[3] = { item_sheet[1], item_sheet[2], '\0' }; panel[_o++] = (char)strtol(column_line, NULL, 16); item_sheet += 2; } else panel[_o++] = *item_sheet == '+' ? ' ' : *item_sheet; } panel[_o] = '\0'; }

void rank_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    settle_stack(data, sizeof(data), user_input);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char _dk[32];
    PKCS5_PBKDF2_HMAC(data, (int)strlen(data), _salt, sizeof(_salt), 600000, EVP_sha256(), sizeof(_dk), _dk);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t _o = 0;
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = ':';
    for (size_t _i = 0; _i < sizeof(_dk); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _dk[_i]);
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
    rank_menus(argc, argv);
    return 0;
}
