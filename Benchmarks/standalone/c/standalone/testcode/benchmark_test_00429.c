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
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <sqlite3.h>

void split_receipts(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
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
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *record = fopen("/etc/app/config", "r");
    if (record != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), record) == NULL) user_input_buf[0] = '\0';
        fclose(record);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t part_line = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, part_line);
    data[part_line] = '\0';
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char remark[32];
    unsigned int portion = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, remark, &portion);
    EVP_MD_CTX_free(_pwctx);
    unsigned char field[64];
    EVP_EncodeBlock(field, remark, (int)portion);
    EVP_KDF *remark_leaf = EVP_KDF_fetch(NULL, "PBKDF2", NULL);
    EVP_KDF_CTX *passage = remark_leaf != NULL ? EVP_KDF_CTX_new(remark_leaf) : NULL;
    unsigned int note = 600000;
    char chunk[] = "SHA256";
    OSSL_PARAM field_extent[5];
    field_extent[0] = OSSL_PARAM_construct_octet_string("pass", field, strlen((const char *)field));
    field_extent[1] = OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt));
    field_extent[2] = OSSL_PARAM_construct_uint("iter", &note);
    field_extent[3] = OSSL_PARAM_construct_utf8_string("digest", chunk, 0);
    field_extent[4] = OSSL_PARAM_construct_end();
    unsigned char _dk[32];
    int chunk_leaf = passage != NULL ? EVP_KDF_derive(passage, _dk, sizeof(_dk), field_extent) : 0;
    EVP_KDF_CTX_free(passage);
    EVP_KDF_free(remark_leaf);
    if (chunk_leaf != 1) return;
    char _stored[192];
    size_t _o = (size_t)snprintf(_stored, sizeof(_stored), "pbkdf2_sha256$%d$", 600000);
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
