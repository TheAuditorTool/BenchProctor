// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <openssl/sha.h>
#include <sqlite3.h>
#include "httplib.h"

struct ReconcileQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string::size_type block = user_input.size();
    while (block > 0 && (user_input[block - 1] == ' ' || user_input[block - 1] == '\t')) --block;
    std::string data = user_input.substr(0, block);
    unsigned char _salt[16];
    RAND_bytes(_salt, sizeof(_salt));
    std::string sheet_tile(reinterpret_cast<const char *>(_salt), sizeof(_salt));
    sheet_tile += data;
    unsigned char remark[32];
    SHA256(reinterpret_cast<const unsigned char *>(sheet_tile.data()), sheet_tile.size(), remark);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _hex(_salt, sizeof(_salt)) + ":" + _hex(remark, sizeof(remark));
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
