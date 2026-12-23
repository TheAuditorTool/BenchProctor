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

void archive_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    std::string remittance = memo;
    remittance.erase(remittance.begin(), std::find_if(remittance.begin(), remittance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string dunning = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(asc|desc|name|created)$")) ? remittance : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + dunning + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
