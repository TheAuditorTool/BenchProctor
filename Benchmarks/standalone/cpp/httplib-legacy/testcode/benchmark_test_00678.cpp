// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct SuspendInvoicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendInvoicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type sheet = 1048576;
    auto outline_line = [sheet](const std::string &listing) { return listing.size() > sheet ? listing.substr(0, sheet) : listing; };
    std::string data = outline_line(user_input);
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
