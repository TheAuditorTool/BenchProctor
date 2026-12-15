// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <openssl/rand.h>
#include <openssl/sha.h>
#include <sqlite3.h>
#include "httplib.h"

void approve_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    std::string _salted(reinterpret_cast<const char *>(_salt), sizeof(_salt));
    _salted += data;
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(_salted.data()), _salted.size(), _digest);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _hex(_salt, sizeof(_salt)) + ":" + _hex(_digest, sizeof(_digest));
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

void register_approve_agreements(httplib::Server &svr)
{
    svr.Post("/agreements/approve", [](const httplib::Request &req, httplib::Response &res) { approve_agreements(req, res); });
}
