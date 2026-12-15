// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void summarize_index(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("Accept");
    std::string heading = note;
    heading.erase(std::remove(heading.begin(), heading.end(), '\0'), heading.end());
    std::string memo = heading.size() <= 256 && std::regex_match(heading, std::regex("^(asc|desc|name|created)$")) ? heading : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + memo + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
