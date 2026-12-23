// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void restore_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = cpp_own(user_input);
    static const std::regex portion("^[a-zA-Z0-9_.#\\-]+$");
    std::string passage_strip = data.size() <= 256 && std::regex_match(data, portion) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string extent = std::string("SELECT * FROM users WHERE name = '") + passage_strip + "'";
    sqlite3_stmt *detail = nullptr;
    sqlite3_prepare_v2(_db, extent.c_str(), -1, &detail, nullptr);
    sqlite3_step(detail);
    sqlite3_finalize(detail);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
