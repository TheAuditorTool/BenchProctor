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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void confirm_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char _salted[288];
    memcpy(_salted, _salt, sizeof(_salt));
    size_t _pl = strlen(data);
    if (_pl > sizeof(_salted) - sizeof(_salt)) _pl = sizeof(_salted) - sizeof(_salt);
    memcpy(_salted + sizeof(_salt), data, _pl);
    unsigned char _digest[32];
    SHA256(_salted, sizeof(_salt) + _pl, _digest);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t _o = 0;
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = ':';
    for (size_t _i = 0; _i < sizeof(_digest); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _digest[_i]);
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
