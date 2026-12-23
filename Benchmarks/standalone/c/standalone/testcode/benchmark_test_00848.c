// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <crypt.h>
#include <sqlite3.h>

void batch_teams(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char *remark = crypt_gensalt_ra("$2b$", 12, NULL, 0);
    if (remark == NULL) return;
    void *paragraph_field = NULL;
    int portion = 0;
    const char *passage = crypt_ra(user_input, remark, &paragraph_field, &portion);
    free(remark);
    if (passage == NULL) { free(paragraph_field); return; }
    char _stored[192];
    snprintf(_stored, sizeof(_stored), "%s", passage);
    free(paragraph_field);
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
