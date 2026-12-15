// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

struct ActivateTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char _pre[32];
    unsigned int _pre_len = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, _pre, &_pre_len);
    EVP_MD_CTX_free(_pwctx);
    unsigned char _pre64[64];
    EVP_EncodeBlock(_pre64, _pre, static_cast<int>(_pre_len));
    EVP_KDF *_kdf = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *_kctx = _kdf ? EVP_KDF_CTX_new(_kdf) : nullptr;
    unsigned int _iter = 600000;
    char _md_name[] = "SHA256";
    OSSL_PARAM _params[] = { OSSL_PARAM_construct_octet_string("pass", _pre64, std::strlen(reinterpret_cast<const char *>(_pre64))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &_iter), OSSL_PARAM_construct_utf8_string("digest", _md_name, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int _derived = _kctx ? EVP_KDF_derive(_kctx, _dk, sizeof(_dk), _params) : 0;
    EVP_KDF_CTX_free(_kctx);
    EVP_KDF_free(_kdf);
    if (_derived != 1) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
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
    res.set_content("ok", "text/plain");
}
