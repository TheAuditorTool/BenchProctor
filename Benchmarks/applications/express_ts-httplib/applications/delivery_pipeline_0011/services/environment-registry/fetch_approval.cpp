// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void fetch_approval(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("field");
    std::string phrase = !passage.empty() ? passage : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string caption = phrase.size() <= 256 && std::regex_match(phrase, _re) ? phrase : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + caption + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
