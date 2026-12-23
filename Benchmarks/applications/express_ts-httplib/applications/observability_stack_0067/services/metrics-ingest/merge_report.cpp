// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void merge_report(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("field");
    std::string cohort;
    for (std::string::size_type _i = 0; _i < remark.size(); ++_i) {
        if (remark[_i] == '%' && _i + 2 < remark.size()) {
            cohort.push_back((char)std::strtol(remark.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { cohort.push_back(remark[_i]); }
    }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, cohort.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
