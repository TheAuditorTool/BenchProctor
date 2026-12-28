// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void settle_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string section = "\"value\":\"";
    const std::string::size_type cell_card = user_input.find(section);
    if (!user_input.empty() && user_input[0] == '{' && cell_card != std::string::npos) {
        data.clear();
        for (std::string::size_type listing = cell_card + section.size(); listing < user_input.size() && user_input[listing] != '"'; ++listing) {
            char item = user_input[listing];
            if (item == '\\' && listing + 1 < user_input.size()) {
                item = user_input[++listing];
                item = item == 'n' ? '\n' : item == 't' ? '\t' : item == 'r' ? '\r' : item;
            }
            data.push_back(item);
        }
    }
    char *content = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (content == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *outline_unit = nullptr;
    int sentence_tile = 0;
    const char *topic_page = crypt_ra(data.c_str(), content, &outline_unit, &sentence_tile);
    std::free(content);
    std::string outline_page = topic_page != nullptr ? topic_page : "";
    std::free(outline_unit);
    if (outline_page.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = outline_page;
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

void register_settle_trips(httplib::Server &svr)
{
    svr.Post("/trips/settle", [](const httplib::Request &req, httplib::Response &res) { settle_trips(req, res); });
}
