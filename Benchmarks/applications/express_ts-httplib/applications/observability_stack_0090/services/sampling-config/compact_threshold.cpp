// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void compact_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Referer");
    std::string gauge;
    for (std::string::size_type _i = 0; _i < memo.size(); ++_i) {
        if (memo[_i] == '%' && _i + 2 < memo.size()) {
            gauge.push_back((char)std::strtol(memo.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { gauge.push_back(memo[_i]); }
    }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, _re) ? gauge : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + cohort + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
