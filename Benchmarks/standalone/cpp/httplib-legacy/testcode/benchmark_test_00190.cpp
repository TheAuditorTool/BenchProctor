// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void reassign_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto element = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = element(user_input);
    char *sample_row = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (sample_row == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *item = nullptr;
    int memo = 0;
    const char *piece = crypt_ra(data.c_str(), sample_row, &item, &memo);
    std::free(sample_row);
    std::string slot_line = piece != nullptr ? piece : "";
    std::free(item);
    if (slot_line.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = slot_line;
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
