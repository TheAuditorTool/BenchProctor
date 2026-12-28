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

void enrich_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    std::string summary = note;
    summary.erase(summary.begin(), std::find_if(summary.begin(), summary.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string excerpt = summary.size() <= 256 && std::regex_match(summary, std::regex("^(asc|desc|name|created)$")) ? summary : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + excerpt + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
