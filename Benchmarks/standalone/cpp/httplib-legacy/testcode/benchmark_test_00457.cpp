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

void plan_suppliers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    unsigned char _opt_salt[16], _opt_dk[32];
    if (RAND_bytes(_opt_salt, sizeof(_opt_salt)) == 1 && PKCS5_PBKDF2_HMAC(_opt.data(), static_cast<int>(_opt.size()), _opt_salt, sizeof(_opt_salt), 600000, EVP_sha256(), sizeof(_opt_dk), _opt_dk) == 1) {
        sqlite3 *_opt_db = nullptr;
        if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = nullptr;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (salt, code_hash) VALUES (?1, ?2)", -1, &_opt_st, nullptr) == SQLITE_OK) {
                sqlite3_bind_blob(_opt_st, 1, _opt_salt, sizeof(_opt_salt), SQLITE_TRANSIENT);
                sqlite3_bind_blob(_opt_st, 2, _opt_dk, sizeof(_opt_dk), SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char memo[32];
    unsigned int subject_column = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, memo, &subject_column);
    EVP_MD_CTX_free(_pwctx);
    unsigned char piece[64];
    EVP_EncodeBlock(piece, memo, static_cast<int>(subject_column));
    char *passage = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (passage == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *item = nullptr;
    int cell_column = 0;
    const char *notice = crypt_ra(reinterpret_cast<const char *>(piece), passage, &item, &cell_column);
    std::free(passage);
    std::string element = notice != nullptr ? notice : "";
    std::free(item);
    if (element.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = element;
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

void register_plan_suppliers(httplib::Server &svr)
{
    svr.Post("/suppliers/plan", [](const httplib::Request &req, httplib::Response &res) { plan_suppliers(req, res); });
}
