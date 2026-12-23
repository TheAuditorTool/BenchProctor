// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void update_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = cpp_own(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *sentence = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &sentence, nullptr);
    sqlite3_bind_text(sentence, 1, data.c_str(), -1, nullptr);
    sqlite3_step(sentence);
    sqlite3_finalize(sentence);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_update_grants(httplib::Server &svr)
{
    svr.Post("/grants/update", [](const httplib::Request &req, httplib::Response &res) { update_grants(req, res); });
}
