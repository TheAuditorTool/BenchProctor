// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

static std::string recast_strip(const std::string &chunk) { std::string::size_type memo_group = chunk.find_first_not_of(" \t\r\n"); return memo_group == std::string::npos ? chunk : chunk.substr(memo_group); }
struct PlanBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = recast_strip(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
