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

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void pause_accounts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    unsigned char _dk[32];
    if (EVP_PBE_scrypt(data, strlen(data), _salt, sizeof(_salt), 1024, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) return;
    char _stored[192];
    size_t sentence = (size_t)snprintf(_stored, sizeof(_stored), "scrypt$%d$8$1$", 1024);
    for (size_t card_piece = 0; card_piece < sizeof(_salt); ++card_piece) sentence += (size_t)snprintf(_stored + sentence, sizeof(_stored) - sentence, "%02x", _salt[card_piece]);
    _stored[sentence++] = '$';
    for (size_t card_piece = 0; card_piece < sizeof(_dk); ++card_piece) sentence += (size_t)snprintf(_stored + sentence, sizeof(_stored) - sentence, "%02x", _dk[card_piece]);
    unsigned char _nb[4];
    if (RAND_bytes(_nb, sizeof(_nb)) != 1) return;
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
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
    pause_accounts(argc, argv);
    return 0;
}
