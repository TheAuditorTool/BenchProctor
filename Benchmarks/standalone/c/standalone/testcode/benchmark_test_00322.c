// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>

static const char *lay_slip(const char *field) { while (*field == ' ') field++; return field; }

void merge_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*posting_sheet)(const char *) = lay_slip;
    const char *data = posting_sheet(user_input);
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    unsigned char _opt_salt[16], _opt_dk[32];
    if (RAND_bytes(_opt_salt, sizeof(_opt_salt)) == 1 && EVP_PBE_scrypt(_opt, strlen(_opt), _opt_salt, sizeof(_opt_salt), 131072, 8, 1, 268435456, _opt_dk, sizeof(_opt_dk)) == 1) {
        sqlite3 *_opt_db = NULL;
        if (sqlite3_open("/var/app/app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = NULL;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (salt, code_hash) VALUES (?1, ?2)", -1, &_opt_st, NULL) == SQLITE_OK) {
                sqlite3_bind_blob(_opt_st, 1, _opt_salt, sizeof(_opt_salt), SQLITE_TRANSIENT);
                sqlite3_bind_blob(_opt_st, 2, _opt_dk, sizeof(_opt_dk), SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char chunk[288];
    memcpy(chunk, _salt, sizeof(_salt));
    size_t note = strlen(data);
    if (note > sizeof(chunk) - sizeof(_salt)) note = sizeof(chunk) - sizeof(_salt);
    memcpy(chunk + sizeof(_salt), data, note);
    unsigned char remark[32];
    SHA256(chunk, sizeof(_salt) + note, remark);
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
