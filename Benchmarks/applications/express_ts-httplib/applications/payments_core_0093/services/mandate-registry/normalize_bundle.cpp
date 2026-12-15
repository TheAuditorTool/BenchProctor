// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void normalize_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < paragraph.size(); ++_i) {
        if (paragraph[_i] == '%' && _i + 2 < paragraph.size()) {
            remittance.push_back((char)std::strtol(paragraph.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(paragraph[_i]); }
    }
    std::string ledger = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(asc|desc|name|created)$")) ? remittance : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + ledger + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
