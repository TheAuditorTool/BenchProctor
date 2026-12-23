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

void batch_tickets(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char record[288];
    memcpy(record, _salt, sizeof(_salt));
    size_t remark_unit = strlen(user_input);
    if (remark_unit > sizeof(record) - sizeof(_salt)) remark_unit = sizeof(record) - sizeof(_salt);
    memcpy(record + sizeof(_salt), user_input, remark_unit);
    unsigned char remark[32];
    SHA256(record, sizeof(_salt) + remark_unit, remark);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t _o = 0;
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = ':';
    for (size_t _i = 0; _i < sizeof(remark); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", remark[_i]);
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
