// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void reassign_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex caption("^[a-zA-Z0-9_.#\\-]+$");
    std::string card_tile = data.size() <= 256 && std::regex_match(data, caption) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + card_tile + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_reassign_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_milestones(req, res); });
}
