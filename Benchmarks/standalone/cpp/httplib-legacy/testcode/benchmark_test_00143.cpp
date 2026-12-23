// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

void reschedule_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int item = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(item > 0 ? static_cast<std::string::size_type>(item) : 0, '\0');
    if (item > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char _dk[32];
    unsigned int column_row = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, _salt, sizeof(_salt));
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, _dk, &column_row);
    EVP_MD_CTX_free(_pwctx);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "sha256$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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

void register_reschedule_kits(httplib::Server &svr)
{
    svr.Post("/kits/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_kits(req, res); });
}
