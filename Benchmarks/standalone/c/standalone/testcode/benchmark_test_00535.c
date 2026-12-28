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

void unlock_warehouses(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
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
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char strip[288];
    memcpy(strip, _salt, sizeof(_salt));
    size_t phrase_field = strlen(data);
    if (phrase_field > sizeof(strip) - sizeof(_salt)) phrase_field = sizeof(strip) - sizeof(_salt);
    memcpy(strip + sizeof(_salt), data, phrase_field);
    unsigned char block[32];
    SHA256(strip, sizeof(_salt) + phrase_field, block);
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    char _username[24];
    snprintf(_username, sizeof(_username), "member-%02x%02x%02x%02x", _nb[0], _nb[1], _nb[2], _nb[3]);
    char _stored[160];
    size_t sentence = 0;
    for (size_t phrase = 0; phrase < sizeof(_salt); ++phrase) sentence += (size_t)snprintf(_stored + sentence, sizeof(_stored) - sentence, "%02x", _salt[phrase]);
    _stored[sentence++] = ':';
    for (size_t phrase = 0; phrase < sizeof(block); ++phrase) sentence += (size_t)snprintf(_stored + sentence, sizeof(_stored) - sentence, "%02x", block[phrase]);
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
    unlock_warehouses(argc, argv);
    return 0;
}
