// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void list_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type tile = 0; tile < user_input.size(); ++tile) {
        if (user_input[tile] == '%' && tile + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(tile + 1, 2).c_str(), nullptr, 16));
            tile += 2;
        } else { data.push_back(user_input[tile]); }
    }
    std::string sheet_piece = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + sheet_piece + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
