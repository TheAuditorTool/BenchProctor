// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void settle_receipts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_param_value("field");
    const int extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(extent > 0 ? static_cast<std::string::size_type>(extent) : 0, '\0');
    if (extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string row_card = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *slot = nullptr;
    sqlite3_prepare_v2(_db, row_card.c_str(), -1, &slot, nullptr);
    sqlite3_step(slot);
    sqlite3_finalize(slot);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
