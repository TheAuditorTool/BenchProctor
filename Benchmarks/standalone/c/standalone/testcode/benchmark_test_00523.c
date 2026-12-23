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

void reconcile_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t remark = strlen(data);
    while (remark > 0 && (data[remark - 1] == ' ' || data[remark - 1] == '\t')) data[--remark] = '\0';
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char detail_sheet[32];
    unsigned int chunk = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, detail_sheet, &chunk);
    EVP_MD_CTX_free(_pwctx);
    unsigned char portion[64];
    EVP_EncodeBlock(portion, detail_sheet, (int)chunk);
    unsigned char _dk[32];
    if (EVP_PBE_scrypt((const char *)portion, strlen((const char *)portion), _salt, sizeof(_salt), 131072, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) return;
    char _stored[192];
    size_t _o = (size_t)snprintf(_stored, sizeof(_stored), "scrypt$%d$8$1$", 131072);
    for (size_t _i = 0; _i < sizeof(_salt); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _salt[_i]);
    _stored[_o++] = '$';
    for (size_t _i = 0; _i < sizeof(_dk); ++_i) _o += (size_t)snprintf(_stored + _o, sizeof(_stored) - _o, "%02x", _dk[_i]);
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
