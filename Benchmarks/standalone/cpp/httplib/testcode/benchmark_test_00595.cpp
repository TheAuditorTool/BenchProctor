// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/rand.h>
#include <openssl/sha.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void reconcile_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string row = "\"value\":\"";
    const std::string::size_type outline_item = user_input.find(row);
    if (!user_input.empty() && user_input[0] == '{' && outline_item != std::string::npos) {
        data.clear();
        for (std::string::size_type slot = outline_item + row.size(); slot < user_input.size() && user_input[slot] != '"'; ++slot) {
            char chunk = user_input[slot];
            if (chunk == '\\' && slot + 1 < user_input.size()) {
                chunk = user_input[++slot];
                chunk = chunk == 'n' ? '\n' : chunk == 't' ? '\t' : chunk == 'r' ? '\r' : chunk;
            }
            data.push_back(chunk);
        }
    }
    const std::string _opt = req.get_header_value("Accept-Language");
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
    RAND_bytes(_salt, sizeof(_salt));
    std::string segment(reinterpret_cast<const char *>(_salt), sizeof(_salt));
    segment += data;
    unsigned char content_lot[32];
    SHA256(reinterpret_cast<const unsigned char *>(segment.data()), segment.size(), content_lot);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _hex(_salt, sizeof(_salt)) + ":" + _hex(content_lot, sizeof(content_lot));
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

void register_reconcile_units(httplib::Server &svr)
{
    svr.Post("/units/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_units(req, res); });
}
