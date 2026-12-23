// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void schedule_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char cell : user_input) { if (cell == '\0') break; data.push_back(cell); }
    static const std::regex text_extent("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string tile = data.size() <= 256 && std::regex_match(data, text_extent) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + tile + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
