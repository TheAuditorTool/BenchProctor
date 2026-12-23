// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

struct ReservePortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReservePortfoliosHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    static const std::regex remark("^[a-zA-Z0-9_.#\\-]+$");
    std::string notice_extent = user_input.size() <= 256 && std::regex_match(user_input, remark) ? user_input : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + notice_extent + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
