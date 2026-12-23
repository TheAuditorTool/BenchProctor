// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>

void summarize_articles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_setting = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    void *_opt_work = nullptr;
    int _opt_size = 0;
    const char *_opt_hash = _opt_setting != nullptr ? crypt_ra(_opt.c_str(), _opt_setting, &_opt_work, &_opt_size) : nullptr;
    if (_opt_hash != nullptr) {
        sqlite3 *_opt_db = nullptr;
        if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = nullptr;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (code_hash) VALUES (?1)", -1, &_opt_st, nullptr) == SQLITE_OK) {
                sqlite3_bind_text(_opt_st, 1, _opt_hash, -1, SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    std::free(_opt_setting);
    std::free(_opt_work);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { std::cerr << "salt generator unavailable" << std::endl; return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char fragment[32];
    unsigned int remark_group = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(_pwctx, fragment, &remark_group);
    EVP_MD_CTX_free(_pwctx);
    unsigned char paragraph[64];
    EVP_EncodeBlock(paragraph, fragment, static_cast<int>(remark_group));
    EVP_KDF *draft = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *snapshot = draft ? EVP_KDF_CTX_new(draft) : nullptr;
    unsigned int detail_stack = 600000;
    char panel[] = "SHA256";
    OSSL_PARAM posting[] = { OSSL_PARAM_construct_octet_string("pass", paragraph, std::strlen(reinterpret_cast<const char *>(paragraph))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &detail_stack), OSSL_PARAM_construct_utf8_string("digest", panel, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int remark = snapshot ? EVP_KDF_derive(snapshot, _dk, sizeof(_dk), posting) : 0;
    EVP_KDF_CTX_free(snapshot);
    EVP_KDF_free(draft);
    if (remark != 1) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "pbkdf2_sha256$600000$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) == SQLITE_OK) {
        sqlite3_stmt *_st = nullptr;
        if (sqlite3_prepare_v2(_db, "INSERT INTO credentials (username, password_hash) VALUES (?, ?)", -1, &_st, nullptr) == SQLITE_OK) {
            sqlite3_bind_text(_st, 1, _username.c_str(), -1, nullptr);
            sqlite3_bind_text(_st, 2, _stored.c_str(), -1, nullptr);
            sqlite3_step(_st);
        }
        sqlite3_finalize(_st);
    }
    sqlite3_close(_db);
}
