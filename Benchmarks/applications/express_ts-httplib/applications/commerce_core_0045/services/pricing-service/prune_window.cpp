// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void prune_window(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    std::string backorder;
    for (std::string::size_type _i = 0; _i < heading.size(); ++_i) {
        if (heading[_i] == '%' && _i + 2 < heading.size()) {
            backorder.push_back((char)std::strtol(heading.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { backorder.push_back(heading[_i]); }
    }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, backorder.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
