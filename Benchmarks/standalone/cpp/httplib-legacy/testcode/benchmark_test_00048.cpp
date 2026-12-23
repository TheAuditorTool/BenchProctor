// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

struct TallyPurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyPurchasesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type tile = 0; tile < user_input.size(); ++tile) {
        if (user_input[tile] == '%' && tile + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(tile + 1, 2).c_str(), nullptr, 16));
            tile += 2;
        } else { data.push_back(user_input[tile]); }
    }
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "sort order: " << _opt_kept << std::endl;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
