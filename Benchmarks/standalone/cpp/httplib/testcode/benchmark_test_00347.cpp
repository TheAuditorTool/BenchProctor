// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct MergeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = !user_input.empty() ? user_input : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
