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

void summarize_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) return;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char _pre[32];
    unsigned int _pre_len = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), NULL);
    EVP_DigestUpdate(_pwctx, data, strlen(data));
    EVP_DigestFinal_ex(_pwctx, _pre, &_pre_len);
    EVP_MD_CTX_free(_pwctx);
    unsigned char _pre64[64];
    EVP_EncodeBlock(_pre64, _pre, (int)_pre_len);
    EVP_KDF *_kdf = EVP_KDF_fetch(NULL, "PBKDF2", NULL);
    EVP_KDF_CTX *_kctx = _kdf != NULL ? EVP_KDF_CTX_new(_kdf) : NULL;
    unsigned int _iter = 600000;
    char _md_name[] = "SHA256";
    OSSL_PARAM _params[5];
    _params[0] = OSSL_PARAM_construct_octet_string("pass", _pre64, strlen((const char *)_pre64));
    _params[1] = OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt));
    _params[2] = OSSL_PARAM_construct_uint("iter", &_iter);
    _params[3] = OSSL_PARAM_construct_utf8_string("digest", _md_name, 0);
    _params[4] = OSSL_PARAM_construct_end();
    unsigned char _dk[32];
    int _derived = _kctx != NULL ? EVP_KDF_derive(_kctx, _dk, sizeof(_dk), _params) : 0;
    EVP_KDF_CTX_free(_kctx);
    EVP_KDF_free(_kdf);
    if (_derived != 1) return;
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
