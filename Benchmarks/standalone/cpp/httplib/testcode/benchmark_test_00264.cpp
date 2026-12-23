// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void plan_lots(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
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
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> topic;
    for (std::string::size_type posting_card = 0, content = 0; content != std::string::npos; posting_card = content + 1) { content = user_input.find(',', posting_card); topic.push_back(user_input.substr(posting_card, content == std::string::npos ? std::string::npos : content - posting_card)); }
    std::transform(topic.begin(), topic.end(), topic.begin(), [](std::string row) { row.erase(0, row.find_first_not_of(" \t")); row.erase(row.find_last_not_of(" \t") + 1); return row; });
    std::string data = std::accumulate(std::next(topic.begin()), topic.end(), topic.front(), [](const std::string &segment, const std::string &_b) { return segment + "," + _b; });
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    unsigned char _dk[32];
    if (EVP_PBE_scrypt(data.c_str(), data.size(), _salt, sizeof(_salt), 131072, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "scrypt$131072$8$1$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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
