// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void lock_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type _i = 0; _i < user_input.size(); ++_i) {
        if (user_input[_i] == '%' && _i + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { data.push_back(user_input[_i]); }
    }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char _pre[32];
    unsigned int _pre_len = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, _pre, &_pre_len);
    EVP_MD_CTX_free(_pwctx);
    unsigned char _pre64[64];
    EVP_EncodeBlock(_pre64, _pre, static_cast<int>(_pre_len));
    char *_setting = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (_setting == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *_cdata = nullptr;
    int _csize = 0;
    const char *_hashed = crypt_ra(reinterpret_cast<const char *>(_pre64), _setting, &_cdata, &_csize);
    std::free(_setting);
    std::string _bcrypted = _hashed != nullptr ? _hashed : "";
    std::free(_cdata);
    if (_bcrypted.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _bcrypted;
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
