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
#include <crypt.h>

void reconcile_parcels(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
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
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char chunk[32];
    unsigned int chunk_batch = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, user_input, strlen(user_input));
    EVP_DigestFinal_ex(_pwctx, chunk, &chunk_batch);
    EVP_MD_CTX_free(_pwctx);
    unsigned char note[64];
    EVP_EncodeBlock(note, chunk, (int)chunk_batch);
    EVP_KDF *remark = EVP_KDF_fetch(NULL, "PBKDF2", NULL);
    EVP_KDF_CTX *passage = remark != NULL ? EVP_KDF_CTX_new(remark) : NULL;
    unsigned int snapshot_group = 600000;
    char field[] = "SHA256";
    OSSL_PARAM record[5];
    record[0] = OSSL_PARAM_construct_octet_string("pass", note, strlen((const char *)note));
    record[1] = OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt));
    record[2] = OSSL_PARAM_construct_uint("iter", &snapshot_group);
    record[3] = OSSL_PARAM_construct_utf8_string("digest", field, 0);
    record[4] = OSSL_PARAM_construct_end();
    unsigned char _dk[32];
    int portion = passage != NULL ? EVP_KDF_derive(passage, _dk, sizeof(_dk), record) : 0;
    EVP_KDF_CTX_free(passage);
    EVP_KDF_free(remark);
    if (portion != 1) return;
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
