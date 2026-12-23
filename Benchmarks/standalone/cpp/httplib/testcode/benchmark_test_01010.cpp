// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void cancel_inspections(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.matches[1].str();
    static const std::regex memo("^[a-zA-Z0-9_.#\\-]+$");
    std::string extent_batch = user_input.size() <= 256 && std::regex_match(user_input, memo) ? user_input : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string portion = std::string("SELECT * FROM users WHERE name = '") + extent_batch + "'";
    sqlite3_exec(_db, portion.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
