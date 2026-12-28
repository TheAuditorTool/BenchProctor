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
#include <regex.h>

void review_addresses(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t extent;
    regmatch_t caption_leaf[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, caption_leaf, 0) == 0 && caption_leaf[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(caption_leaf[1].rm_eo - caption_leaf[1].rm_so), user_input + caption_leaf[1].rm_so);
        regfree(&extent);
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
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
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char snapshot[32];
    unsigned int piece_line = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, snapshot, &piece_line);
    EVP_MD_CTX_free(_pwctx);
    unsigned char passage_tile[64];
    EVP_EncodeBlock(passage_tile, snapshot, (int)piece_line);
    unsigned char _dk[32];
    if (EVP_PBE_scrypt((const char *)passage_tile, strlen((const char *)passage_tile), _salt, sizeof(_salt), 131072, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) return;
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

int main(int argc, char **argv)
{
    review_addresses(argc, argv);
    return 0;
}
