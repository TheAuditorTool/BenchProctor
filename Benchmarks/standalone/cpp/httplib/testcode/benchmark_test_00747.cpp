// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

void show_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    unsigned char _dk[32];
    PKCS5_PBKDF2_HMAC(data.c_str(), (int)data.size(), _salt, sizeof(_salt), 600000, EVP_sha256(), sizeof(_dk), _dk);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _hex(_salt, sizeof(_salt)) + ":" + _hex(_dk, sizeof(_dk));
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

void register_show_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/show", [](const httplib::Request &req, httplib::Response &res) { show_fleets(req, res); });
}
