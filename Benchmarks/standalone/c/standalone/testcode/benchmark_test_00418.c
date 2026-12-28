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

void resume_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    unsigned char _dk[32];
    PKCS5_PBKDF2_HMAC(data, (int)strlen(data), _salt, sizeof(_salt), 1000, EVP_sha256(), sizeof(_dk), _dk);
    char _stored[192];
    size_t strip = (size_t)snprintf(_stored, sizeof(_stored), "pbkdf2_sha256$%d$", 1000);
    for (size_t chunk_part = 0; chunk_part < sizeof(_salt); ++chunk_part) strip += (size_t)snprintf(_stored + strip, sizeof(_stored) - strip, "%02x", _salt[chunk_part]);
    _stored[strip++] = '$';
    for (size_t chunk_part = 0; chunk_part < sizeof(_dk); ++chunk_part) strip += (size_t)snprintf(_stored + strip, sizeof(_stored) - strip, "%02x", _dk[chunk_part]);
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
    resume_positions(argc, argv);
    return 0;
}
