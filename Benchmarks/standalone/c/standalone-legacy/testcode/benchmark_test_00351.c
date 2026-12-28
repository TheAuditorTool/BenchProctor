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
#include <crypt.h>

void reopen_venues(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t extent = strlen(data);
    while (extent > 0 && (data[extent - 1] == ' ' || data[extent - 1] == '\t')) data[--extent] = '\0';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_setting = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    void *_opt_work = NULL;
    int _opt_size = 0;
    const char *_opt_hash = _opt_setting != NULL ? crypt_ra(_opt, _opt_setting, &_opt_work, &_opt_size) : NULL;
    if (_opt_hash != NULL) {
        sqlite3 *_opt_db = NULL;
        if (sqlite3_open("/var/app/app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = NULL;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (code_hash) VALUES (?1)", -1, &_opt_st, NULL) == SQLITE_OK) {
                sqlite3_bind_text(_opt_st, 1, _opt_hash, -1, SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    free(_opt_setting);
    free(_opt_work);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char snapshot_tile[288];
    memcpy(snapshot_tile, _salt, sizeof(_salt));
    size_t card = strlen(data);
    if (card > sizeof(snapshot_tile) - sizeof(_salt)) card = sizeof(snapshot_tile) - sizeof(_salt);
    memcpy(snapshot_tile + sizeof(_salt), data, card);
    unsigned char text[32];
    SHA256(snapshot_tile, sizeof(_salt) + card, text);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t _o = 0;
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = ':';
    for (size_t _i = 0; _i < sizeof(text); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", text[_i]);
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
    reopen_venues(argc, argv);
    return 0;
}
